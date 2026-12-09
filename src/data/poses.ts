import { PoseGuideItem } from '../types/photobooth';

// 14 illustrated pose guides (7 Solo + 7 Duo/Besties) rendered over 800x600 viewBox
export const POSE_GUIDES: PoseGuideItem[] = [
  // SOLO POSES
  {
    id: 'solo-cheek-heart',
    mode: 'solo',
    title: 'Cheek Heart',
    tip: 'Tilt head slightly and form C-shaped half hearts beside each cheek',
    svgInner: `
      <circle cx="400" cy="242" r="96" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M266 392 C270 330 330 315 400 315 C470 315 530 330 534 392" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>
      <path d="M294 252 C264 242 258 274 286 290 C296 296 306 286 306 274" fill="none" stroke="#FDA4AF" stroke-width="6" stroke-linecap="round"/>
      <path d="M506 252 C536 242 542 274 514 290 C504 296 494 286 494 274" fill="none" stroke="#FDA4AF" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'solo-peace-wink',
    mode: 'solo',
    title: 'Peace & Wink',
    tip: 'Hold a playful V-sign near your eye and give a soft wink',
    svgInner: `
      <circle cx="390" cy="246" r="94" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M264 410 C272 346 328 326 390 326 C452 326 508 346 516 410" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>
      <path d="M476 232 L494 166 M496 238 L528 182" fill="none" stroke="#FDA4AF" stroke-width="7" stroke-linecap="round"/>
      <circle cx="492" cy="256" r="22" fill="none" stroke="#FDA4AF" stroke-width="5"/>
      <path d="M342 232 Q356 220 370 232" fill="none" stroke="#FDE047" stroke-width="5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'solo-coquette-chin',
    mode: 'solo',
    title: 'Coquette Chin Rest',
    tip: 'Cup your chin lightly in your palms with relaxed shoulders',
    svgInner: `
      <circle cx="400" cy="236" r="92" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M326 320 L356 364 L400 372 L444 364 L474 320" fill="none" stroke="#FDA4AF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M272 440 L348 370 M528 440 L452 370" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
      <path d="M400 132 L386 122 V142 Z M400 132 L414 122 V142 Z" fill="none" stroke="#FDA4AF" stroke-width="4" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'solo-cat-paws',
    mode: 'solo',
    title: 'Kitty Paws',
    tip: 'Curl both hands beside your face like soft cat paws',
    svgInner: `
      <circle cx="400" cy="250" r="92" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <circle cx="282" cy="288" r="34" fill="none" stroke="#FDA4AF" stroke-width="6" stroke-dasharray="8 6"/>
      <circle cx="518" cy="288" r="34" fill="none" stroke="#FDA4AF" stroke-width="6" stroke-dasharray="8 6"/>
      <path d="M332 168 L348 130 L372 158 M468 168 L452 130 L428 158" fill="none" stroke="#FDA4AF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'solo-finger-frame',
    mode: 'solo',
    title: 'Finger Frame',
    tip: 'Form an L-frame with both hands to highlight your smile',
    svgInner: `
      <circle cx="400" cy="256" r="88" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M262 210 V156 H328" fill="none" stroke="#FDA4AF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M538 308 V362 H472" fill="none" stroke="#FDA4AF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'solo-head-heart',
    mode: 'solo',
    title: 'Overhead Heart',
    tip: 'Raise both arms overhead to touch fingertips in a big heart',
    svgInner: `
      <circle cx="400" cy="294" r="88" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M276 266 C236 170 342 100 400 166 C458 100 564 170 524 266" fill="none" stroke="#FDA4AF" stroke-width="7" stroke-linecap="round"/>
      <path d="M282 440 C294 388 340 374 400 374 C460 374 506 388 518 440" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>
    `,
  },
  {
    id: 'solo-glance',
    mode: 'solo',
    title: 'Editorial Glance',
    tip: 'Turn shoulder 45° and glance softly back toward the lens',
    svgInner: `
      <circle cx="426" cy="238" r="92" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M250 456 C280 356 352 332 436 332 C508 332 544 370 560 442" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>
      <path d="M294 234 L322 234 M310 222 L324 234 L310 246" fill="none" stroke="#FDA4AF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },

  // DUO / BESTIES POSES
  {
    id: 'duo-cheek-to-cheek',
    mode: 'duo',
    title: 'Cheek-to-Cheek Squeeze',
    tip: 'Lean heads together in the center and smile close together',
    svgInner: `
      <circle cx="324" cy="252" r="86" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <circle cx="476" cy="252" r="86" fill="none" stroke="#FDA4AF" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M196 446 C208 366 260 342 324 342 M604 446 C592 366 540 342 476 342" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>
      <path d="M400 156 C400 144 385 138 379 148 C373 138 358 144 358 156 C358 172 379 184 379 184 C379 184 400 172 400 156Z" fill="none" stroke="#FDA4AF" stroke-width="4" transform="translate(21, -24)"/>
    `,
  },
  {
    id: 'duo-shared-heart',
    mode: 'duo',
    title: 'Two-Hand Heart',
    tip: 'Each friend forms half of one big heart right between you',
    svgInner: `
      <circle cx="272" cy="254" r="82" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <circle cx="528" cy="254" r="82" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M400 324 C400 324 344 286 344 244 C344 220 364 206 382 206 C392 206 397 212 400 220 C403 212 408 206 418 206 C436 206 456 220 456 244 C456 286 400 324 400 324Z" fill="none" stroke="#FDA4AF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'duo-chin-stack',
    mode: 'duo',
    title: 'Stacked Chins',
    tip: 'Front friend sits slightly lower while back friend rests chin above',
    svgInner: `
      <circle cx="400" cy="190" r="78" fill="none" stroke="#FDA4AF" stroke-width="5" stroke-dasharray="12 10"/>
      <circle cx="400" cy="340" r="84" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M270 486 C284 434 336 420 400 420 C464 420 516 434 530 486" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>
    `,
  },
  {
    id: 'duo-bunny-prank',
    mode: 'duo',
    title: 'Secret Bunny Ears',
    tip: 'One friend flashes peace-sign bunny ears behind the other’s head',
    svgInner: `
      <circle cx="316" cy="272" r="84" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <circle cx="508" cy="250" r="82" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M294 182 L276 112 M334 182 L352 112" fill="none" stroke="#FDA4AF" stroke-width="7" stroke-linecap="round"/>
      <path d="M342 192 L438 242" fill="none" stroke="#FDA4AF" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'duo-cool-back',
    mode: 'duo',
    title: 'Cool Back-to-Back',
    tip: 'Angle away from each other with serious or cool model faces',
    svgInner: `
      <circle cx="286" cy="236" r="82" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <circle cx="514" cy="236" r="82" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M400 176 V420" fill="none" stroke="#FDA4AF" stroke-width="4" stroke-dasharray="8 8"/>
      <path d="M180 434 C196 346 250 328 336 328 M620 434 C604 346 550 328 464 328" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>
    `,
  },
  {
    id: 'duo-double-peace',
    mode: 'duo',
    title: 'Mirror Peace Signs',
    tip: 'Both tilt inward symmetrically and flash matching peace signs',
    svgInner: `
      <circle cx="300" cy="250" r="80" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <circle cx="500" cy="250" r="80" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M204 236 L186 176 M224 238 L216 174" fill="none" stroke="#FDA4AF" stroke-width="7" stroke-linecap="round"/>
      <path d="M596 236 L614 176 M576 238 L584 174" fill="none" stroke="#FDA4AF" stroke-width="7" stroke-linecap="round"/>
    `,
  },
  {
    id: 'duo-lily-peek',
    mode: 'duo',
    title: 'Coquette Shoulder Peek',
    tip: 'Front friend hugs forward while second friend peeks over their shoulder',
    svgInner: `
      <circle cx="348" cy="296" r="86" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10"/>
      <circle cx="482" cy="204" r="78" fill="none" stroke="#FDA4AF" stroke-width="5" stroke-dasharray="12 10"/>
      <path d="M220 470 C236 394 288 380 356 380 C414 380 456 398 476 470" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>
    `,
  },
];
