// ── ADD OR EDIT ENTRIES HERE ─────────────────────────────────────────────
// Times are UTC (Z). Japan time = UTC+9, so 03:00Z = 12:00 JST.
// cat: gacha | event | campaign   kind: limited | new | rerun | duel | event | campaign | story
// end: null when the end date isn't announced.  ex: end of medal exchange / reward claim period (optional).
// icon: character image file in /Kn8 Characters/ (gachas) or an emoji.  link: page path from the site root.
const ENTRIES = [
  // Gachas
  { id:'jugo', name:'Jugo Ogata', cat:'gacha', kind:'new', start:'2026-11-15T03:00:00Z', end:'2026-12-02T02:59:59Z', ex:'2026-12-09T02:59:59Z', icon:'JugoOgata-COTFD.png', link:'characters/jugo-ogata-cotfd/', sub:'Captain of the Fourth Division' },
  { id:'defender', name:'Defender Gacha', cat:'gacha', kind:'rerun', start:'2026-11-22T03:00:00Z', end:'2026-12-08T02:59:59Z', ex:'2026-12-15T02:59:59Z', icon:'IsaoShinomiya-TUIW.png', link:'banners/', sub:'7 ★5 Defenders' },
  { id:'zoee', name:'Zoee Wanderfalke', cat:'gacha', kind:'limited', start:'2026-12-01T03:00:00Z', end:'2026-12-23T02:59:59Z', ex:'2026-12-30T02:59:59Z', icon:'ZoeeWanderfalke-RC.png', link:'characters/zoee-wanderfalke-rc/', sub:'Red Christmas' },
  { id:'sagan', name:'Sagan Shinomiya', cat:'gacha', kind:'new', start:'2026-12-10T03:00:00Z', end:'2026-12-29T02:59:59Z', ex:'2027-01-05T02:59:59Z', icon:'SaganShinomiya-CF.png', link:'characters/sagan-shinomiya-cf/', sub:'Christmas Frontline' },
  { id:'kikoru', name:'Kikoru Shinomiya', cat:'gacha', kind:'rerun', start:'2026-12-13T03:00:00Z', end:'2026-12-30T02:59:59Z', ex:'2027-01-06T02:59:59Z', icon:'KikoruShinomiya-WR.png', link:'characters/kikoru-shinomiya-wr/', sub:'Waterside Respite (rerun)' },
  { id:'mina', name:'Mina Ashiro', cat:'gacha', kind:'limited', start:'2026-12-18T03:00:00Z', end:'2027-01-08T02:59:59Z', ex:'2027-01-15T02:59:59Z', icon:'MinaAshiro-HS.png', link:'characters/mina-ashiro-hs/', sub:'Helper Santa' },
  { id:'duelgacha', name:'DUEL Gacha', cat:'gacha', kind:'duel', start:'2026-12-21T03:00:00Z', end:'2027-06-08T02:59:59Z', ex:null, icon:'⚔️', link:'gameguide/duel/', sub:'Tickets only, rotating lineup' },
  { id:'free8', name:'8 Free Pulls Daily Gacha', cat:'gacha', kind:'campaign', start:'2026-12-26T03:00:00Z', end:'2027-01-18T02:59:59Z', ex:null, icon:'🎟️', link:'gameguide/gacha/', sub:'Tickets only (8-pull per ticket); tickets claimable until Jan 10 18:59 UTC' },
  { id:'aoi', name:'Aoi Kaguragi & Haruichi Izumo', cat:'gacha', kind:'limited', start:'2026-12-31T15:00:00Z', end:'2027-01-20T02:59:59Z', ex:'2027-01-27T02:59:59Z', icon:'AoiKaguragi-TELKN8.png', link:'characters/aoi-kaguragi-telkn8/', sub:'The Emerald Light Kaiju No. 8' },
  { id:'paid5', name:'Paid-Only ★5 Guaranteed Gacha', cat:'gacha', kind:'campaign', start:'2026-12-31T15:00:00Z', end:'2027-01-11T02:59:59Z', ex:null, icon:'💎', link:'banners/', sub:'2 pulls total, 10-pull with Paid Dimensional Crystals only' },
  // Events
  { id:'duel0', name:'DUEL Season 0', cat:'event', kind:'duel', start:'2026-12-21T03:00:00Z', end:'2027-01-03T14:59:59Z', ex:'2027-01-04T14:59:59Z', icon:'⚔️', link:'gameguide/duel/', sub:'Rewards claimable until Jan 4' },
  { id:'santa1', name:'Santa CLOZER, Deploy! Part 1', cat:'event', kind:'event', start:'2026-12-01T03:00:00Z', end:null, icon:'🎄', link:'gameguide/events/' },
  { id:'fba-ltd', name:'Fierce Battle Area (Limited)', cat:'event', kind:'event', start:'2026-12-04T03:00:00Z', end:'2027-01-03T02:59:59Z', icon:'👹', link:'gameguide/events/' },
  { id:'fba-ice', name:'Fierce Battle Area (Attribute): Ice', cat:'event', kind:'event', start:'2026-12-07T03:00:00Z', end:null, icon:'🧊', link:'gameguide/events/', sub:'Permanent, no end date' },
  { id:'rush', name:'Kaiju Rush', cat:'event', kind:'event', start:'2026-12-10T03:00:00Z', end:'2026-12-24T02:59:59Z', sub:'Areas unlock every 2 days (Dec 10, 12, 14, 16)', icon:'🌀', link:'gameguide/events/' },
  { id:'conquest', name:'Large Conquest: Snowy Night Flare', cat:'event', kind:'event', start:'2026-12-16T03:00:00Z', end:'2027-01-12T02:59:59Z', icon:'🏔️', link:'gameguide/events/' },
  { id:'santa2', name:'Santa CLOZER, Deploy! Part 2', cat:'event', kind:'event', start:'2026-12-18T03:00:00Z', end:'2026-12-31T14:59:59Z', ex:'2027-01-08T02:59:59Z', sub:'Event exchange until Jan 8', icon:'🎄', link:'gameguide/events/' },
  { id:'score', name:'Score Battle 2', cat:'event', kind:'event', start:'2026-12-22T03:00:00Z', end:'2026-12-31T14:59:59Z', icon:'🏆', link:'gameguide/events/' },
  { id:'dsd4', name:'Dimensional Swarm Disaster Season 4', cat:'event', kind:'event', start:'2026-12-23T03:00:00Z', end:'2027-01-22T02:59:59Z', ex:'2027-01-27T03:00:00Z', icon:'🌌', link:'gameguide/dimensional-swarm-disaster/' },
  { id:'raid', name:'Raid Battle: Kaiju A', cat:'event', kind:'event', start:'2026-12-24T03:00:00Z', end:null, icon:'💥', link:'gameguide/events/', sub:'Runs until the Boss Kaiju is defeated; end time announced later. Ranking rewards mailed from Jan 4 18:00 JST.' },
  { id:'frontline', name:'Defense Frontline', cat:'event', kind:'event', start:'2026-12-26T19:00:00Z', end:'2026-12-31T18:59:59Z', icon:'🛡️', link:'gameguide/events/', sub:'5 days, a different Kaiju each day, 3 attempts per day' },
  { id:'newtrain', name:'New Training: Bovine-Type Kaiju β', cat:'event', kind:'event', start:'2026-12-31T15:00:00Z', end:null, icon:'🧬', link:'combat/uniparts/', sub:'New Bovine-Type Unipart β set' },
  { id:'newchapter', name:'New Chapter Event (Part 2 Ch. 3)', cat:'event', kind:'story', start:'2026-12-31T15:00:00Z', end:'2027-02-01T02:59:59Z', icon:'📖', link:'gameguide/story/', sub:'Score battles; Part 2 Chapter 3 "One Mind, One Body"' },
  { id:'fba-ltd2', name:'Fierce Battle Area (Limited) – new', cat:'event', kind:'event', start:'2027-01-03T03:00:00Z', end:null, icon:'👹', link:'gameguide/events/', sub:'Details TBA' },
  { id:'fba-attr2', name:'Fierce Battle Area (Attribute): new stages', cat:'event', kind:'event', start:'2027-01-06T03:00:00Z', end:null, icon:'🧊', link:'gameguide/events/', sub:'Details TBA' },
  { id:'totalwar', name:'Total War', cat:'event', kind:'event', start:'2027-01-08T03:00:00Z', end:null, icon:'⚔️', link:'gameguide/events/', sub:'Details TBA' },
  { id:'conquest2', name:'Large Conquest (new)', cat:'event', kind:'event', start:'2027-01-12T03:00:00Z', end:null, icon:'🏔️', link:'gameguide/events/', sub:'Details TBA' },
  { id:'story', name:'Main Story Part 2 Chapter 3: One Mind, One Body', cat:'event', kind:'story', start:'2026-12-31T15:00:00Z', end:null, icon:'📖', link:'gameguide/story/', sub:'Clear it for a special Home background' },
  { id:'missions', name:'THE GAME Missions renewal', cat:'event', kind:'event', start:'2027-02-01T03:00:00Z', end:null, icon:'📋', link:'gameguide/events/', sub:'Current THE GAME Missions end; claim rewards before then' },
  // Campaigns
  { id:'c-manual', name:'2x Training: Defense Force Manual', cat:'campaign', kind:'campaign', start:'2026-12-31T19:00:00Z', end:'2027-01-10T18:59:59Z', icon:'📘', link:'gameguide/events/', sub:'Up to 10 doubled clears per day' },
  { id:'c-kaijumite', name:'2x Training: Kaijumite', cat:'campaign', kind:'campaign', start:'2027-01-10T19:00:00Z', end:'2027-01-20T18:59:59Z', icon:'📘', link:'gameguide/events/', sub:'Up to 10 doubled clears per day' },
  { id:'c-role', name:'2x Training: Role Material', cat:'campaign', kind:'campaign', start:'2026-12-10T03:00:00Z', end:null, icon:'📘', link:'gameguide/events/' },
  { id:'c-uni', name:'2x Training: Unimaterial', cat:'campaign', kind:'campaign', start:'2026-12-19T19:00:00Z', end:'2026-12-31T18:59:59Z', icon:'📘', link:'gameguide/events/' },
  { id:'c-login2', name:'Santa CLOZER Part 2 Login Bonus', cat:'campaign', kind:'campaign', start:'2026-12-18T03:00:00Z', end:'2026-12-31T18:59:59Z', icon:'🎁', link:'gameguide/events/', sub:'Home background, up to 10 Pickup Tickets, 1 Stamina Jelly' },
  { id:'c-ch3login', name:'Part 2 Ch. 3 Release Celebration Login Bonus', cat:'campaign', kind:'campaign', start:'2026-12-31T15:00:00Z', end:'2027-01-27T18:59:59Z', icon:'🎁', link:'gameguide/events/', sub:'Up to 10 Pickup Tickets, Home background, THE GAME Tickets, Stamina Jellies' },
  { id:'c-newyear', name:'2027 New Year Packs', cat:'campaign', kind:'campaign', start:'2026-12-31T15:00:00Z', end:'2027-01-08T18:59:59Z', icon:'🛍️', link:'gameguide/events/', sub:'Limited-time shop packs' },
  { id:'c-pass', name:'Defense Force Pass', cat:'campaign', kind:'campaign', start:'2026-12-31T19:00:00Z', end:'2027-01-29T03:59:59Z', icon:'🎖️', link:'gameguide/events/', sub:'Ends at next maintenance; the pass screen still shows Jan 29 18:59 UTC' },
  { id:'c-xmas', name:'Christmas Gift Login Bonus', cat:'campaign', kind:'campaign', start:'2026-12-21T19:00:00Z', end:'2026-12-31T18:59:59Z', sub:'Home background + up to 10 Pickup Tickets', icon:'🎁', link:'gameguide/events/' },
  { id:'c-tickets', name:'8 Free Pulls: Daily Ticket Login Bonus', cat:'campaign', kind:'campaign', start:'2026-12-26T03:00:00Z', end:'2027-01-10T18:59:59Z', icon:'🎟️', link:'gameguide/gacha/', sub:'1 ticket per day, up to 10 tickets' }
];
