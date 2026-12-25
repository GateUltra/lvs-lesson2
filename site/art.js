'use strict';
// The end card is a live schematic projected over the night skyline.
const nightArt=(()=>{
 const sky=Array.from({length:39},(_,i)=>{
   const h=35+(i*171%143),x=23*i,y=455-h;
   const wins=Array.from({length:Math.floor(h/12)},(_,j)=>`<path d="M${x+4} ${y+7+j*12}h4m4 0h4" stroke="${(i+j)%3?'#36736c':'#e0ac5b'}" stroke-width="3"/>`).join('');
   return `<rect x="${x}" y="${y}" width="21" height="${h}" fill="#081b20"/>${wins}`;
 }).join('');
 const pads=Array.from({length:6},(_,i)=>{
   const y=113+47*i,v=[75,177,273,273,177,375][i],c=['#ffd888','#89fed7','#99d4fb','#99d4fb','#89fed7','#ffd888'][i];
   return `<path d="M489 ${y} C604 ${y} 627 ${v} 759 ${v}" stroke="${c}" stroke-width="3" fill="none"/><path class="labPulse" d="M489 ${y} C604 ${y} 627 ${v} 759 ${v}" stroke="white" stroke-width="6" fill="none" style="animation-delay:-${i*.5}s"/><circle cx="489" cy="${y}" r="7" stroke="${c}" fill="#163330" stroke-width="3"/><circle cx="759" cy="${v}" r="12" stroke="${c}" fill="#163330" stroke-width="3"/>`
 }).join('');
 return `<svg class="art" viewBox="0 0 896 470" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
 <defs><radialGradient id="eve"><stop stop-color="#19655a"/><stop offset="1" stop-color="#061c28"/></radialGradient><pattern id="scopeGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#477871" fill="none" stroke-width=".7"/></pattern></defs>
 <rect x="-780" y="-640" width="2456" height="1750" fill="url(#eve)"/><g opacity=".5">${sky}</g>
 <g class="schematicScope"><g class="machine"><rect x="365" y="35" width="480" height="388" rx="21" fill="#102924" stroke="#78a99c" stroke-width="5"/><rect x="381" y="51" width="448" height="343" rx="12" fill="#0a282b"/><rect x="381" y="51" width="448" height="343" rx="12" fill="url(#scopeGrid)"/><rect x="550" y="406" width="94" height="4" fill="#708f86"/><circle cx="816" cy="407" r="5" fill="#ffd577"/></g>
 <g class="disc"><rect x="418" y="89" width="71" height="142" rx="8" fill="#105647" stroke="#7ad4ac"/><rect x="418" y="228" width="71" height="142" rx="8" fill="#224e68" stroke="#a1cde2"/>${pads}<g fill="#bcecd9" font-family="mono" font-size="14" text-anchor="middle"><text x="451" y="162">mp1</text><text x="451" y="300">mn1</text><text x="795" y="80">vdd</text><text x="795" y="182">a</text><text x="795" y="278">y</text><text x="795" y="380">vss</text></g></g>
 <g class="lensFocus"><circle cx="625" cy="219" r="94" stroke="#e4b85f" stroke-width="1.7" fill="#d79c3211" stroke-dasharray="5 6"/><path d="M587 219h76m-38-38v76" stroke="#ffda82" stroke-width="2"/><circle cx="625" cy="219" r="25" fill="#ffce6711" stroke="#ffcd6e" stroke-width="3"/></g></g></svg>`
})();
