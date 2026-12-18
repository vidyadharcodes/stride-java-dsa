function landscape(){
let seed=41,rand=()=> (seed=seed*16807%2147483647)/2147483647
function forest(x,y,w,n,h,c,slope){return Array.from({length:n},(_,i)=>{let k=rand(),z=h*(.24+rand()*.76);return '<use href="#pine" transform="translate('+(x+k*w)+' '+(y+k*slope)+') scale('+z/100+')" fill="'+c+'"/>'}).join('')}
return `<svg viewBox="0 0 760 245" preserveAspectRatio="none" aria-hidden="true"><defs>
<linearGradient id="fade"><stop stop-color="#ebe7ff"/><stop offset=".38" stop-color="#ebe7ff" stop-opacity="0"/></linearGradient>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#d8d3ff"/><stop offset=".68" stop-color="#faedff"/></linearGradient>
<path id="pine" d="M-2 0v-10l-18 3 12-19-9 3 11-20-8 4 10-22-6 3 10-42 10 42-6-3 10 22-8-4 11 20-9-3 12 19-18-3V0"/>
</defs><path fill="url(#sky)" d="M0 0H760V245H0z"/><circle cx="420" cy="90" r="50" fill="#ffca77"/>
<g fill="#fff" opacity=".75"><path d="M137 84q10-8 34-7 12-18 33-13 29-42 58 2 25-4 33 11l51 7zM594 72q20-6 42-6 13-20 32-15 22-33 50 4 21-3 42 17zM270 105l51-6q19-24 42-4 15-3 27 7z"/></g>
<path stroke="#64569f" stroke-width="2" fill="none" d="M300 40q8-1 12 6 3-7 11-9m-42 18q6 0 9 4 2-5 8-6m48 11q5-1 9 4 3-6 9-6"/>
<path fill="#c0b7fa" d="M0 137l86-35 49 20 61-28 29 12 41-19 56 37 29-15 17 6 29-10 64 35 69-22 67-29 34 19 42-28 21 7 66-38v196H0z"/>
<path fill="#a396ed" d="M0 110l101 28 75-22 64 18 32-12 60 28 64-27 16 4 48-25 68 24 80-15 34 13 67-30 51 21v130H0z"/>
<path fill="#7867d5" d="M130 183l117-36 90 34 54-24 54-14 32-26 33-15 42-41 27 18 8 13 41 24 40 33 92-28v124H130z"/>
<path fill="#5444ae" d="M552 61l27 18 8 13 41 24 40 33 92-28v124H489l69-74 27-41-30-32 7-10z"/>
<path fill="#998bf3" d="M552 61l-23 45-26 15-19 29-81 31 42-38 32-26 33-15z"/>
<path stroke="#35286a" stroke-width="3" d="M552 63V20"/><path fill="#7040ea" d="M553 21c19-7 27 9 46 2l-7 10 6 9c-20 6-27-9-45-2z"/>
<path fill="#6354bd" d="M0 149q167-9 292 27t208-7q98-21 260-43v119H0z"/>
${forest(615,157,160,65,45,'#5444ad',-32)}
<path fill="#5141a6" d="M200 245q177-88 301-65t259-57v122z"/>
<path fill="#ffe6bd" d="M552 61q-5 24-38 43t-4 23q64 8-5 28t-12 27q142 15 11 63h-99q213-49 72-57-73-7 19-36 71-18 9-22-39-6 6-28 32-16 41-41"/>
${forest(30,205,303,90,48,'#6553c3',8)}
<path fill="#403484" d="M0 180q191-23 423 65H0zM510 245q102-44 250-82v82z"/>
${forest(110,190,274,64,66,'#403484',53)}${forest(564,235,200,66,90,'#403484',-65)}
<path fill="#2b235f" d="M570 245l190-48v48zM0 209l327 36H0z"/>
${forest(600,246,164,31,112,'#2b235f',-39)}${forest(91,225,190,30,92,'#2b235f',16)}
<path fill="url(#fade)" d="M0 0H760V245H0z"/></svg>`}
