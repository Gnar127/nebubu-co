import sizes from './hub/film-sizes.json'

// Some mobile players probe bytes 0-1 before requesting an MP4. When the
// static binding ignores Range, stream only the requested part of the file.
export default {
  async fetch(request,env){
    const response=await env.ASSETS.fetch(request)
    const path=new URL(request.url).pathname
    if(response.status!==200||!sizes[path])return response
    const headers=new Headers(response.headers)
    headers.set('Accept-Ranges','bytes')
    const full=()=>new Response(response.body,{headers})
    // ASSETS may omit Content-Length until the response is sent to the client.
    const size=Number(headers.get('Content-Length'))||sizes[path]
    const match=/^bytes=(\d*)-(\d*)$/i.exec(request.headers.get('Range')||'')
    const validator=request.headers.get('If-Range')
    if(request.method!=='GET'||!size||!match||(!match[1]&&!match[2]))return full()
    if(validator&&validator!==headers.get('ETag')&&validator!==headers.get('Last-Modified'))return full()

    const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]))
    const end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1
    if(start>end){
      await response.body.cancel()
      return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
    }
    const length=end-start+1
    headers.set('Content-Range',`bytes ${start}-${end}/${size}`)
    headers.set('Content-Length',String(length))
    if(length===size)return new Response(response.body,{status:206,headers})

    // FixedLengthStream preserves Content-Length on the wire. Stop reading
    // the source as soon as the requested interval has been delivered.
    const stream=new FixedLengthStream(length)
    const reader=response.body.getReader()
    const writer=stream.writable.getWriter()
    async function copy(){
      let offset=0
      try{
        while(offset<=end){
          const {value,done}=await reader.read()
          if(done)throw Error('Incomplete MP4')
          const next=offset+value.byteLength
          if(next>start)await writer.write(value.subarray(Math.max(0,start-offset),end-offset+1))
          offset=next
        }
        await writer.close()
      }catch(error){
        await writer.abort(error)
      }finally{
        await reader.cancel()
      }
    }
    copy().catch(()=>{}) // A seek or dismissal can cancel both streams.
    return new Response(stream.readable,{status:206,headers})
  }
}
