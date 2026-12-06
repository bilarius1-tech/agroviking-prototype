/* Линейные иконки техники, нарисованы для проекта. Единый стиль: сетка 64, штрих 3, скругления. */
window.KI={
loader:'<circle cx="43" cy="44" r="10"/><circle cx="43" cy="44" r="3"/><circle cx="18" cy="49" r="6"/><path d="M12 43v-8h20v9"/><path d="M32 36V21h13l6 14"/><path d="M36 25h8l2 7h-10z"/><path d="M32 30 10 22"/><path d="M26 36 16 28"/><path d="M10 22 5 31h11l1-7"/>',
blade:'<path d="M5 20c14 12 40 12 54 0v14c-14 12-40 12-54 0z"/><path d="M5 34c14 12 40 12 54 0"/><path d="M32 41v10"/><path d="M22 51h20"/><path d="M14 20v-8M50 20v-8"/>',
bucket:'<path d="M8 26h48l-5 20q-1 4-5 4H18q-4 0-5-4z"/><path d="M10 33h44"/><path d="M20 26v-9h8v9M36 26v-9h8v9"/><path d="M17 50l3 7 3-7M30 50l3 7 3-7M43 50l3 7 3-7"/>',
mower:'<rect x="6" y="36" width="52" height="12" rx="3"/><path d="M14 54h12M38 54h12"/><path d="M22 36V22h20v14"/><path d="M32 22V10"/><path d="M27 10h10"/><circle cx="19" cy="42" r="1.6"/><circle cx="45" cy="42" r="1.6"/>',
rake:'<circle cx="13" cy="46" r="8"/><circle cx="32" cy="46" r="8"/><circle cx="51" cy="46" r="8"/><circle cx="13" cy="46" r="2"/><circle cx="32" cy="46" r="2"/><circle cx="51" cy="46" r="2"/><path d="M6 32h52"/><path d="M13 38v-6M32 38v-6M51 38v-6"/><path d="M32 32V16l-8-8M32 16l8-8"/>',
all:'<rect x="8" y="8" width="20" height="20" rx="3"/><rect x="36" y="8" width="20" height="20" rx="3"/><rect x="8" y="36" width="20" height="20" rx="3"/><rect x="36" y="36" width="20" height="20" rx="3"/>',
soil:'<path d="M8 24h48"/><path d="M16 24v14q0 8-7 10M32 24v14q0 8-7 10M48 24v14q0 8-7 10"/><path d="M32 24 25 10h14z"/>',
press:'<circle cx="26" cy="32" r="16"/><circle cx="26" cy="32" r="9"/><circle cx="26" cy="32" r="3"/><path d="M42 40h16"/><circle cx="50" cy="48" r="6"/><path d="M6 52h30"/>',
communal:'<rect x="6" y="28" width="48" height="14" rx="7"/><path d="M13 42v10M22 42v10M31 42v10M40 42v10M49 42v10"/><path d="M30 28V14h18"/><path d="M48 10v8"/>',
trailer:'<path d="M6 18h40v22H6z"/><path d="M6 28h40"/><circle cx="20" cy="46" r="6"/><circle cx="38" cy="46" r="6"/><path d="M46 36h12"/>',
excav:'<path d="M10 54h18"/><path d="M18 54V42l10-28 20 6"/><path d="M48 20l6 20"/><path d="M54 40l-8 8h12z"/><circle cx="28" cy="14" r="2"/>'
};
window.ki=function(n,c){return '<svg class="ki '+(c||'')+'" viewBox="0 0 64 64" aria-hidden="true">'+(KI[n]||KI.all)+'</svg>'};
