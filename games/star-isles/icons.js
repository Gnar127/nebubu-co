// Brass outlines on enamel: one seal per clan.
const paths={
  flight:'<path d="M3 4q8 0 9 8Q13 4 21 4l-1 5-4 2h3l-3 4-4 1-4-1-3-4h3L4 9Z" fill="#87dbe7"/><path d="M12 13v8m-3-2 3 2 3-2"/>',
  land:'<path d="M12 2v13m-6-5 6 6 6-6M3 18v3h18v-3"/>',
  map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/><path stroke="#d16a51" d="M6 12q3-4 6 0t6-1"/>',
  book:'<path fill="#fbda86" d="M4 3h14q2 0 2 2v16H6q-3 0-3-3V5q0-2 1-2Z"/><path d="M19 17H6q-3 0-3 2M7 3v14"/><path fill="#fff7d6" d="m14 6 1.2 2.8L18 10l-2.8 1.2L14 14l-1.2-2.8L10 10l2.8-1.2z"/>',
  mail:'<rect fill="#ed9667" x="2" y="6" width="20" height="15" rx="3"/><path fill="#ffdea1" d="m3 7 9 8 9-8z"/><circle fill="#d86159" cx="12" cy="13" r="2"/>',
  camera:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4" fill="#91ced2"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="#ffad63"/><circle cx="16" cy="12" r="2" fill="#73d0bb"/><circle cx="10" cy="18" r="2" fill="#ffad63"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  arrow:'<path d="M3 12h18m-8-8 8 8-8 8"/>',
  jump:'<path d="M5 12 12 4l7 8m-7-8v13M4 17q-4 5 8 5t8-5"/>',
  walk:'<path d="M3 20 12 2l9 18-9-5z" fill="#ffdc7c"/>',
  sun:'<circle cx="12" cy="12" r="5" fill="#ffcc4e"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  moon:'<path d="M20 17A10 10 0 0 1 7 3q-8 6-2 15 7 8 15-1Z" fill="#ffce66"/><path d="m17 2 1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/>',
  star:'<path d="M12 2q1.5 8 10 10-8 1-10 10-1.5-9-10-10 8.5-2 10-10Z" fill="#ffda62"/>',
  heart:'<path d="M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z" fill="#fa918b"/>',
  talk:'<path d="M4 16q-2-2-2-6 0-7 10-7t10 7q0 8-11 8l-6 3z"/><path d="M8 10h.2m3.8 0h.2m3.8 0h.2"/>',
  music:'<path d="M9 17V6l12-3v11M9 10l12-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/>',
  0:'<circle cx="12" cy="12" r="7"/><ellipse cx="12" cy="12" rx="11" ry="3" transform="rotate(-32 12 12)"/><path d="M4 3v4M2 5h4"/>',
  1:'<path d="M4 5h16M7 2h10M7 5q-9 7 0 13h10q9-6 0-13M9 5q-6 6 0 13m6-13q6 6 0 13M12 18v4M8 18v3m8-3v3"/>',
  2:'<path d="M5 13h14l-2 8H7zM5 13C1 10 5 7 8 7c-1-3 3-3 4-5 1 4 6 2 5 6 4-1 6 3 2 5M8 7l5 1m-3 8 .3 2m4-2-.3 2"/>',
  3:'<path d="M12 22V11Q12 5 3 4q0 10 9 10m0-2q0-8 10-10-1 10-10 10M3 18q2-2 5 0m8 0q3-2 5 0"/>',
  4:'<path d="M5 16 14 2l1 7 4 7M3 16q-3 5 9 5t9-5ZM4 3v5M2 5h4M17 5h5m-2.5-2.5v5"/>',
  5:'<circle cx="11" cy="12" r="9"/><circle cx="11" cy="12" r="3"/><path d="M21 2v9l-5 5M5 12q0-4 4-5"/>',
  6:'<path d="M6 19a4 4 0 1 1 0-8 6 6 0 0 1 12 0 4 4 0 1 1 0 8ZM3 3l3 0m-1.5-1.5v3M10 14l1 1m3-1 1-1"/>',
  7:'<path d="M2 8 12 3l10 5-10 5zM6 11v6q6 4 12 0v-6m4-3v9"/>',
  8:'<circle cx="12" cy="12" r="10"/><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>'
}
export const ico=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+paths[n]+'</svg>'
// Die-cut souvenirs for the travel controls. Each silhouette has its own paper edge.
const stickers = (() => {
  const edge = d => `<path d="${d}" fill="#fff9e6" stroke="#fff9e6" stroke-width="6.3"/>`
  const outline = d => `<path d="${d}" fill="none" stroke-width="2.6"/>`
  const star = 'M0-10Q1.6-1.9 9 0 1.6 1.9 0 10-1.6 1.9-9 0-1.6-1.9 0-10Z'
  const paw = `<ellipse cx="-9" cy="-1" rx="2.7" ry="3.8" transform="rotate(-27 -9 -1)"/>
    <ellipse cx="-3.5" cy="-6.2" rx="2.75" ry="3.9" transform="rotate(-11 -3.5 -6.2)"/>
    <ellipse cx="3.5" cy="-6.2" rx="2.75" ry="3.9" transform="rotate(11 3.5 -6.2)"/>
    <ellipse cx="9" cy="-1" rx="2.7" ry="3.8" transform="rotate(27 9 -1)"/>
    <path d="M-6.4 3.7C-3.7 1.4-3.6-1 0-1S3.7 1.4 6.4 3.7C10 7.6 6.7 10.7 3.5 9.7Q0 8.3-3.5 9.7C-6.7 10.7-10 7.6-6.4 3.7Z"/>`
  const map = 'M6 15Q6.1 13.6 7.5 13L18.8 8.4 31.7 13 42.5 8.6Q45 7.6 45.2 10.3L48.3 37Q48.6 39 46.7 39.6L34 44.3 19.2 39.8 6 44.4Q3.6 45.2 3.8 42.3Z'
  const pin = 'M34.8 26Q25.3 18.4 25.7 11.9A9 9 0 1 1 43.7 12.6Q43.6 18 34.8 26Z'
  const book = 'M6.1 13.3Q5.7 8.2 11 7.3L36.8 3.9Q40.6 3.4 41.3 7.4L45.8 38.6Q46.4 41.3 43.6 41.7L16.5 45.6Q10.6 46.5 9.8 40.6Z'
  const bookmark = 'M29.8 39.5 30.9 48.2 34.5 44.9 39.1 47.2 37.9 38.3Z'
  const parcel = 'M5.8 15.2 23.9 9Q25.5 8.5 27.3 9L45.7 14.5Q47.8 15 47.6 17L46 37Q45.8 39 43.9 39.7L26.8 47.5Q25.3 48 23.6 47.4L7.7 40.2Q6 39.4 5.8 37.6L4.3 18Q4 15.8 5.8 15.2Z'
  const bow = 'M25.7 13.2Q18.9.3 13.4 6.3C8 13.4 16.8 16.7 25.5 16.1 33.9 17 45.4 13.1 38.6 6.4Q32.5 1.2 25.7 13.2Z'
  const bag = 'M9 25 9.2 19.6Q10 8.3 25.4 8.3 41.3 8 42.8 19.6L44 37.6Q44.8 47 36.5 47.7L16.3 48Q7.9 48.3 8 40.4Z'
  const pockets = 'M11.5 26.4C4 24.9 3.2 29.8 4.2 37.1Q4.5 41.5 11.3 40.6ZM41 26.4C48.5 24.9 49 29.8 47.7 37.1Q47.3 41.5 41 40.6Z'
  const loop = 'M18.4 11.8C17 1.2 33.8.5 33.7 11.8L29.4 11.5Q29.7 7.5 25.8 7.5 22.3 7.5 22.6 11.8Z'
  const wing = 'M25.2 34.9Q16.7 42.1 11.4 31.5 6 30.8 5.6 23.2 2.3 19.9 3.9 12.9Q4.5 10.8 6.5 12.2C12.7 17.1 21.7 13.8 25.5 24Z'
  const wings = `<path d="${wing}" fill="#fffef3"/>
    <path d="M4.5 17.5Q6 23.3 15.6 23.2L9.7 23.6Q15.9 30.7 23 28.1L24.7 34.6Q16.7 42 11.4 31.5 6 30.8 5.6 23.2Z" fill="#87e4f2" stroke="none"/>
    <path d="M5.6 23.2Q8.4 25.2 12.8 24.6M11.4 31.5Q14.4 32.5 17.1 31" fill="none" stroke-width="2"/>
    ${outline(wing)}`
  const flightStar = 'M23.7 21.3 26 15.5 28.3 21.3Q29.7 25.4 33.8 27L39.8 29.1 33.8 31.4Q29.7 32.7 28.3 37L26 43 23.7 37Q22.3 32.7 18.2 31.4L12.2 29.1 18.2 27Q22.3 25.4 23.7 21.3Z'
  const print = 'M10.2 24.7C.6 20.7 4.1 7.3 13.2 11.1 12.5 2.7 22.4.7 25 8.1 27.8.4 37.2 2.8 36.8 11.2 45.2 6.8 50.9 19.2 41 24.7 43.6 34.5 36.7 41.1 28 38.1Q25 37.2 21 38.3C12.8 40.6 6.3 34 10.2 24.7Z'
  const streaks = 'M14 40.2 12.8 44.4M25.2 41.6 24.8 48M36.4 40.2 37.2 44.9'
  const cloud = 'M13.8 28.6C5.1 26.2-.4 38.8 7.9 42.1Q10.8 43.3 15.1 42.6C17.8 48.3 29.6 49.2 33.6 44.2 51.3 48.2 52.1 25.6 38 28.9Q32.6 18.8 24 24.4 18.4 22.6 13.8 28.6Z'
  const arrow = 'M20.8 5.1Q26.1 4.1 31.2 5.1L31 19.3 38.1 18.4Q41.3 18.1 39.4 21.3L27.9 34.6Q26.1 36.6 24.2 34.6L12.4 21.5Q10.3 18.3 13.8 18.7L20.8 19.3Z'
  const crown = 'M19 12.4V9.8Q19 3.7 26 3.7 33 3.7 33 9.8V12.4L29.1 13.4V9.8Q29.1 7.3 26 7.3 22.9 7.3 22.9 9.8V13.4Z'
  const watch = 'M45.5 28.5A19.5 19.5 0 1 1 6.5 28.5 19.5 19.5 0 1 1 45.5 28.5Z'

  return {
    map: `${edge(map)}${edge(pin)}
      <path d="${map}" fill="#ffe395"/>
      <path d="M18.8 8.4 31.7 13 34 44.3 19.2 39.8Z" fill="#e9b358" stroke="none"/>
      <path d="M9 16 18.9 12 32 16.8 42.2 12.7 44.6 36.6 34 40.4 19.2 36 7.5 40Z" fill="#85e4ee" stroke="none"/>
      <path d="M9 16 19 12 23 13.5C24 22 18 18 17 23S10.2 26 8.6 26.7ZM28.3 38.7C25.8 32.1 31.2 34.5 33.4 30.1S42.4 27.5 44.1 28.4L44.6 36.6 34 40.4Z" fill="#91d851" stroke="none"/>
      <path d="M19 10 19.2 39M31.7 14 34 43" fill="none" stroke="#92643a" stroke-opacity=".6" stroke-width="1.8"/>
      <path d="M13.2 31.5C19.1 24 22.7 36 32.8 24.1" stroke="#934633" stroke-width="2.4" stroke-dasharray="2 3.8" fill="none"/>
      <path d="m10 30 5 5m-5 0 5-5" stroke="#d1363e" stroke-width="2.7"/>
      ${outline(map)}
      <path d="${pin}" fill="#ff5a50"/>
      <circle cx="34.7" cy="12.1" r="3.6" fill="#fffadd" stroke="none"/>`,
    book: `${edge(book)}${edge(bookmark)}
      <path d="${book}" fill="#247f95"/>
      <path d="M11 39Q11.8 35 15.2 34.5L43 30.5 44.8 40.3 15.7 44.5Q10.9 45 11 39Z" fill="#fff5c9"/>
      <path d="M14.7 40 43.8 36.5" stroke="#dcad65" stroke-width="1.7"/>
      <path d="${bookmark}" fill="#ff604e" stroke-width="1.9"/>
      <path d="M6 13Q5.6 8.1 11 7.3L36.8 3.9Q40.6 3.4 41.3 7.4L44.3 31Q44.8 33.5 41.9 34L15 37.6Q10.5 38 10.1 41.4Z" fill="#34d1bd"/>
      <path d="M11.5 10 36.5 6.9" stroke="#a4f9dd" stroke-width="2.1"/>
      <path d="M12.4 7.6 16.5 37.2 14.2 37.6Q11 38 10.1 40.7L6.1 13.3Q5.7 8.2 11 7.3Z" fill="#2488a7" stroke-width="1.7"/>
      <g transform="translate(28.2 20.8) rotate(-12) scale(.94)">
        <g stroke="#fffceb" stroke-width="4" fill="#fffceb">${paw}</g>
        <g fill="#ff809a" stroke="#91384a" stroke-width="1.55">${paw}</g>
      </g>
      <path d="m7 17 5-.7m-4 8 5-.7m-4 8 5-.7" stroke="#ffd54e" stroke-width="2.6"/>
      ${outline(book)}<path d="${bookmark}" fill="#ff604e" stroke-width="1.9"/>`,
    letters: `${edge(parcel)}${edge(bow)}
      <path d="${parcel}" fill="#ffc368"/>
      <path d="M25.9 24 47.6 16 46 38 25.7 47.5Z" fill="#e88946" stroke="none"/>
      <path d="M4.7 16.3 24 9 46.5 15.7 26 24Z" fill="#ffdf8d"/>
      <path d="M5 22.5 25.9 30.9 47 22.1M25.9 24V46.9" fill="none" stroke-width="1.85"/>
      <path d="M14.6 12.1 35.1 19.1 34.3 43.4 39.7 40.8 40.6 17 19.6 10.2Z" fill="#46ccb0" stroke-width="1.55"/>
      <path d="M37 11.6 13.4 19.3 14.6 42.9 19.5 45 18.5 21.2 42.4 13.6Z" fill="#5de4bd" stroke-width="1.55"/>
      ${outline(parcel)}
      <path d="${bow}" fill="#ef5651"/>
      <path d="M16.1 9.5Q20 9.4 24.6 14.4M29 13.2Q32.2 9.2 35.1 9.4" fill="none" stroke="#ffb071" stroke-width="2.1"/>
      <circle cx="26" cy="14" r="4.2" fill="#ffcc39" stroke-width="2"/>
      <path d="m31 15 2.8 10" stroke-width="1.9"/>
      <path d="M31 24.7 36.2 22 41.7 25.4 42.8 34.5 32.4 36.2Z" fill="#fffae4" stroke-width="1.65"/>
      <path d="${star}" fill="#ef6349" stroke="none" transform="translate(37 29.8) scale(.42)"/>`,
    menu: `${edge(bag)}${edge(pockets)}${edge(loop)}
      <path d="${loop}" fill="#ffc34d" stroke-width="2"/>
      <path d="${pockets}" fill="#338eaa"/>
      <path d="M4.7 30.9 9.7 31.4M42.9 31.5 47.7 31" stroke="#95f3d5"/>
      <path d="${bag}" fill="#e34b45"/>
      <path d="M9.3 23.6Q8.6 8.3 25.5 8.5 41.4 8 42.7 21L42.8 24.7Q33.4 30.8 9.3 23.6Z" fill="#ff745b"/>
      <path d="M14.7 18.2Q17.2 12.2 24 12" fill="none" stroke="#ffbd8e" stroke-width="2.7"/>
      <path d="M14.5 35.6Q14 30.7 20.1 30.7L33.7 30Q38.2 30.1 38.6 34.6L39 39.4Q39.1 43.9 34.9 43.9L19.2 44.4Q14.5 44.5 14.6 39.9Z" fill="#ffae46" stroke-width="2.1"/>
      <path d="m15.1 35.9 23.1-.7m-6.8.8.2 3.9" stroke-width="2"/>
      <path d="M22 19.5 30 19.4 30 28.5Q26.5 32 22 28.5Z" fill="#ffdb67" stroke-width="2"/>
      <circle cx="26" cy="25.3" r="1.5" fill="#613721" stroke="none"/>
      <path d="${star}" fill="#fff395" stroke="#7f4334" stroke-width="2.6" transform="translate(35.2 16.7) rotate(16) scale(.57)"/>
      ${outline(bag)}`,
    flight: `<g stroke="#344561">
      ${edge(wing)}<g transform="translate(52 0) scale(-1 1)">${edge(wing)}</g>${edge(flightStar)}
      ${wings}<g transform="translate(52 0) scale(-1 1)">${wings}</g>
      <path d="${flightStar}" fill="#ffc029" stroke="#723c26"/>
      <path d="M26 18.5V29H15.9Q23.5 27.4 26 18.5ZM26 29H35.7Q28.2 30.8 26 39.4Z" fill="#fff174" stroke="none"/>
      <path d="${star}" transform="translate(26 29.2) scale(.45)" fill="#fffad4" stroke="none"/>
      <path d="${star}" transform="translate(16 9.2) rotate(12) scale(.47)" fill="#ffe445" stroke="#fff8d8" stroke-width="6"/>
      <path d="${star}" transform="translate(37.6 8.3) rotate(-12) scale(.32)" fill="#ffe445" stroke="#fff8d8" stroke-width="6"/>
    </g>`,
    jump: `${edge(streaks)}${edge(print)}
      <path d="${streaks}" fill="none" stroke="#149ab0" stroke-width="3.5"/>
      <path d="${print}" fill="#fff9d8"/>
      <path d="M10.2 24.7Q9.9 36.2 22.3 33 24 32.3 28.3 33.4 39.1 36.2 41.2 24.7C43.6 34.5 36.7 41.1 28 38.1Q25 37.2 21 38.3C12.8 40.6 6.3 34 10.2 24.7Z" fill="#ffcb83" stroke="none"/>
      <g fill="#ff8495" stroke="#ae4852" stroke-width="1.2" transform="translate(25.5 20.8) scale(1.37)">${paw}</g>
      <path d="M21.8 25.3Q23 22.6 25.2 22.7" stroke="#ffe9e0" stroke-width="2.2" fill="none"/>
      ${outline(print)}`,
    down: `${edge(cloud)}${edge(arrow)}
      <path d="${cloud}" fill="#fffef2" stroke="#344561"/>
      <path d="M5.6 36Q12.2 40.2 17.3 37.4 25 44 32.1 39.5 40.1 42.6 47.8 35.4 45.7 46.5 33.6 44.2C29.6 49.2 17.8 48.3 15.1 42.6Q8 43.5 5.6 36Z" fill="#7ad9f2" stroke="none"/>
      <g stroke="#344561">${outline(cloud)}</g>
      <path d="${arrow}" fill="#ffbd2c"/>
      <path d="M23.8 8.4V22L17.7 21.4M27.5 8.4H24" stroke="#fff6a2" stroke-width="3" fill="none"/>
      <path d="M26.1 33 37.1 20.7 33 21.4 24.3 31.2Z" stroke="none" fill="#fa782e"/>
      <path d="M14.2 8 14.4 13M37.9 10.1 38 14.4" stroke="#fff9e6" stroke-width="5.8"/>
      <path d="M14.2 8 14.4 13M37.9 10.1 38 14.4" stroke="#239aaf" stroke-width="2.8"/>`,
    time: `${edge(watch)}${edge(crown)}
      <path d="${crown}" fill="#ffd63e" stroke-width="2.1"/>
      <path d="${watch}" fill="#ffbc3e"/>
      <path d="M9.5 27.6A16.5 16.5 0 0 1 26 12" stroke="#fff797" fill="none" stroke-width="2.9"/>
      <circle cx="26" cy="28.5" r="14.1" fill="#fff7d9" stroke-width="2.1"/>
      <path d="M26 17V19M37.6 28.5H35.8M26 40V38.2M14.5 28.5H16.4" stroke-width="2.4"/>
      <path d="M26 28.5 20 23.8" stroke-width="3.2"/>
      <path d="M26 28.5 31.5 20.5" stroke="#df4a45" stroke-width="3.2"/>
      <circle cx="26" cy="28.5" r="2.2" fill="#49cacf" stroke-width="1.8"/>
      ${outline(watch)}`
  }
})()

export function souvenir(key) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52" fill="none" stroke="#543338" stroke-width="2.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${stickers[key] || ''}</svg>`
}
