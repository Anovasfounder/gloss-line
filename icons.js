/* GlossLine icon registry. Each icon is the JSON spec from glossline-icons.md
   plus `category` and `tags`. Add an icon by appending its spec here. */
window.GLOSSLINE_DATA = {
 "version": "1.0",
 "categories": [
  {
   "id": "essentials",
   "label": "Essentials",
   "symbol": "home",
   "blurb": "The everyday basics"
  },
  {
   "id": "communication",
   "label": "Communication",
   "symbol": "chat",
   "blurb": "Messages and alerts"
  },
  {
   "id": "people",
   "label": "People",
   "symbol": "users",
   "blurb": "Profiles and feelings"
  },
  {
   "id": "files",
   "label": "Files",
   "symbol": "documents",
   "blurb": "Folders and documents"
  },
  {
   "id": "time",
   "label": "Time",
   "symbol": "calendar",
   "blurb": "Dates and schedules"
  },
  {
   "id": "finance",
   "label": "Finance",
   "symbol": "wallet",
   "blurb": "Money and payments"
  }
 ],
 "icons": [
  {
   "name": "calendar",
   "back": [
    "M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"
   ],
   "front": [
    "M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"
   ],
   "marks": [
    {
     "d": "M47 76L56 71V97",
     "w": 9
    },
    {
     "d": "M70 71H87L75 97",
     "w": 9
    }
   ],
   "line": [
    "M42 26H86A22 22 0 0 1 108 48V90A22 22 0 0 1 86 112H42A22 22 0 0 1 20 90V48A22 22 0 0 1 42 26Z",
    "M44 16V34",
    "M84 16V34",
    "M20 54H108"
   ],
   "line_fill": [
    "M38 74A6 6 0 1 0 50 74A6 6 0 1 0 38 74Z",
    "M58 74A6 6 0 1 0 70 74A6 6 0 1 0 58 74Z",
    "M78 74A6 6 0 1 0 90 74A6 6 0 1 0 78 74Z",
    "M38 93A6 6 0 1 0 50 93A6 6 0 1 0 38 93Z",
    "M58 93A6 6 0 1 0 70 93A6 6 0 1 0 58 93Z"
   ],
   "category": "time",
   "tags": [
    "date",
    "schedule",
    "event",
    "day",
    "plan"
   ]
  },
  {
   "name": "documents",
   "back": [
    "M68 16H92A20 20 0 0 1 112 36V84A20 20 0 0 1 92 104H68A20 20 0 0 1 48 84V36A20 20 0 0 1 68 16Z"
   ],
   "front": [
    "M34 44H64A18 18 0 0 1 82 62V94A18 18 0 0 1 64 112H34A18 18 0 0 1 16 94V62A18 18 0 0 1 34 44Z"
   ],
   "marks": [
    {
     "d": "M32 68H64",
     "w": 10
    },
    {
     "d": "M32 88H52",
     "w": 10
    }
   ],
   "line": [
    "M46 40V34A18 18 0 0 1 64 16H94A18 18 0 0 1 112 34V74A18 18 0 0 1 94 92H82",
    "M34 40H64A18 18 0 0 1 82 58V94A18 18 0 0 1 64 112H34A18 18 0 0 1 16 94V58A18 18 0 0 1 34 40Z",
    "M34 66H64",
    "M34 86H52"
   ],
   "category": "files",
   "tags": [
    "notes",
    "pages",
    "copy",
    "paper",
    "sheets"
   ]
  },
  {
   "name": "users",
   "back": [
    "M62 36A20 20 0 1 0 102 36A20 20 0 1 0 62 36Z",
    "M48 94C48 74 63 62 82 62S114 74 114 94C114 103 108 108 99 108H65C54 108 48 103 48 94Z"
   ],
   "front": [
    "M26 44A20 20 0 1 0 66 44A20 20 0 1 0 26 44Z",
    "M14 101C14 82 28 70 46 70S78 82 78 101C78 109 72 114 64 114H28C20 114 14 109 14 101Z"
   ],
   "marks": [],
   "line": [
    "M50 22A20 20 0 1 1 50 62A20 20 0 1 1 50 22Z",
    "M19 109C19 89 32 77 50 77S81 89 81 109",
    "M80 22A20 20 0 0 1 80 62",
    "M95 80C105 86 111 96 111 109"
   ],
   "category": "people",
   "tags": [
    "team",
    "group",
    "people",
    "members",
    "friends"
   ]
  },
  {
   "name": "folder",
   "back": [
    "M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"
   ],
   "front": [
    "M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"
   ],
   "marks": [],
   "line": [
    "M18 38C18 28 25 22 35 22H47C53 22 57 24 61 28L67 34H93C103 34 110 41 110 51V89C110 99 103 106 93 106H35C25 106 18 99 18 89Z",
    "M18 54H110"
   ],
   "category": "files",
   "tags": [
    "directory",
    "files",
    "storage"
   ]
  },
  {
   "name": "home",
   "back": [
    "M54 19C60 14 68 14 74 19L106 46C110 50 112 54 112 60V86C112 100 102 110 88 110H40C26 110 16 100 16 86V60C16 54 18 50 22 46Z"
   ],
   "front": [
    "M58 64H70A18 18 0 0 1 88 82V96A18 18 0 0 1 70 114H58A18 18 0 0 1 40 96V82A18 18 0 0 1 58 64Z"
   ],
   "marks": [
    {
     "d": "M64 82V96",
     "w": 10
    }
   ],
   "line": [
    "M20 55C20 50 22 47 25 44L56 19C61 15 67 15 72 19L103 44C106 47 108 50 108 55V90C108 101 100 109 89 109H39C28 109 20 101 20 90Z",
    "M50 88H78"
   ],
   "category": "essentials",
   "tags": [
    "house",
    "start",
    "main",
    "dashboard"
   ]
  },
  {
   "name": "chat",
   "back": [
    "M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"
   ],
   "front": [
    "M54 44C76 44 94 59 94 79S76 114 54 114C47 114 41 113 35 110L22 113C17 114 14 110 16 106L20 95C16 90 14 85 14 79C14 59 32 44 54 44Z"
   ],
   "marks": [
    {
     "type": "fill",
     "d": "M30 79A6 6 0 1 0 42 79A6 6 0 1 0 30 79ZM48 79A6 6 0 1 0 60 79A6 6 0 1 0 48 79ZM66 79A6 6 0 1 0 78 79A6 6 0 1 0 66 79Z"
    }
   ],
   "line": [
    "M64 18C90 18 110 37 110 62S90 106 64 106C56 106 49 104 43 101L24 108C21 109 19 107 20 104L26 86C21 79 18 71 18 62C18 37 38 18 64 18Z"
   ],
   "line_fill": [
    "M38 62A6 6 0 1 0 50 62A6 6 0 1 0 38 62Z",
    "M58 62A6 6 0 1 0 70 62A6 6 0 1 0 58 62Z",
    "M78 62A6 6 0 1 0 90 62A6 6 0 1 0 78 62Z"
   ],
   "category": "communication",
   "tags": [
    "message",
    "bubble",
    "conversation",
    "talk",
    "comment"
   ]
  },
  {
   "name": "bell",
   "back": [
    "M50 100A14 14 0 1 0 78 100A14 14 0 1 0 50 100Z",
    "M64 14H64A8 8 0 0 1 72 22V30A8 8 0 0 1 64 38H64A8 8 0 0 1 56 30V22A8 8 0 0 1 64 14Z"
   ],
   "front": [
    "M64 24C84 24 98 39 98 60V72C98 78 100 81 104 85C110 91 107 100 98 100H30C21 100 18 91 24 85C28 81 30 78 30 72V60C30 39 44 24 64 24Z"
   ],
   "marks": [
    {
     "d": "M46 61C46 51 52 44 61 42",
     "w": 8
    }
   ],
   "line": [
    "M64 26C83 26 96 40 96 60V72C96 80 108 85 108 91C108 95 105 96 100 96H28C23 96 20 95 20 91C20 85 32 80 32 72V60C32 40 45 26 64 26Z",
    "M64 17V26",
    "M52 108C55 110 59 111 64 111S73 110 76 108"
   ],
   "category": "communication",
   "tags": [
    "notification",
    "alert",
    "alarm",
    "reminder"
   ]
  },
  {
   "name": "search",
   "back": [
    "M82 69L111 98C116 103 116 108 112 112C108 116 103 116 98 111L69 82Z"
   ],
   "front": [
    "M16 56A40 40 0 1 0 96 56A40 40 0 1 0 16 56Z"
   ],
   "marks": [
    {
     "d": "M37 55C38 45 45 38 55 37",
     "w": 9
    }
   ],
   "line": [
    "M20 56A36 36 0 1 0 92 56A36 36 0 1 0 20 56Z",
    "M83 83L108 108"
   ],
   "category": "essentials",
   "tags": [
    "find",
    "magnifier",
    "lookup",
    "zoom"
   ]
  },
  {
   "name": "plus",
   "back": [],
   "front": [
    "M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"
   ],
   "marks": [
    {
     "d": "M64 42V86",
     "w": 10
    },
    {
     "d": "M42 64H86",
     "w": 10
    }
   ],
   "line": [
    "M64 24V104",
    "M24 64H104"
   ],
   "category": "essentials",
   "tags": [
    "add",
    "new",
    "create"
   ]
  },
  {
   "name": "plus-button",
   "back": [
    "M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"
   ],
   "front": [],
   "marks": [
    {
     "d": "M64 42V86",
     "w": 10
    },
    {
     "d": "M42 64H86",
     "w": 10
    }
   ],
   "line": [
    "M64 24V104",
    "M24 64H104"
   ],
   "category": "essentials",
   "tags": [
    "add",
    "new",
    "create",
    "fab",
    "solid"
   ]
  },
  {
   "name": "wallet",
   "back": [
    "M42 16H78A18 18 0 0 1 96 34V58A18 18 0 0 1 78 76H42A18 18 0 0 1 24 58V34A18 18 0 0 1 42 16Z"
   ],
   "front": [
    "M38 40H90A22 22 0 0 1 112 62V90A22 22 0 0 1 90 112H38A22 22 0 0 1 16 90V62A22 22 0 0 1 38 40Z"
   ],
   "marks": [
    {
     "type": "fill",
     "d": "M83 76A7 7 0 1 0 97 76A7 7 0 1 0 83 76Z"
    },
    {
     "d": "M34 60H56",
     "w": 9
    }
   ],
   "line": [
    "M42 36H86A22 22 0 0 1 108 58V86A22 22 0 0 1 86 108H42A22 22 0 0 1 20 86V58A22 22 0 0 1 42 36Z",
    "M32 36V34C32 27 37 22 44 22H78C86 22 92 28 92 36",
    "M108 60H90A12 12 0 0 0 90 84H108"
   ],
   "category": "finance",
   "tags": [
    "payment",
    "money",
    "card",
    "pay",
    "balance"
   ]
  },
  {
   "name": "heart",
   "back": [
    "M82 28C85 21 92 18 98 19C107 21 112 30 112 41C112 65 94 84 82 93C70 84 52 65 52 41C52 28 60 18 70 18C75 18 80 22 82 28Z"
   ],
   "front": [
    "M52 112C48 112 14 91 14 63C14 49 24 39 36 39C43 39 49 42 52 48C55 42 61 39 68 39C80 39 90 49 90 63C90 91 56 112 52 112Z"
   ],
   "marks": [
    {
     "d": "M29 62C29 56 32 52 38 51",
     "w": 8
    }
   ],
   "line": [
    "M64 108C60 108 17 82 17 50C17 33 29 22 43 22C52 22 60 27 64 35C68 27 76 22 85 22C99 22 111 33 111 50C111 82 68 108 64 108Z"
   ],
   "category": "people",
   "tags": [
    "favourite",
    "favorite",
    "like",
    "love"
   ]
  },
  {
   "name": "check",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M42 65L57 80L86 48","w":10}],
   "line": ["M42 65L57 80L86 48"],
   "category": "essentials",
   "tags": ["confirm","done","success"]
  },
  {
   "name": "close",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M46 46L82 82M82 46L46 82","w":10}],
   "line": ["M46 46L82 82M82 46L46 82"],
   "category": "essentials",
   "tags": ["cancel","dismiss","cross"]
  },
  {
   "name": "minus",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M42 64H86","w":10}],
   "line": ["M42 64H86"],
   "category": "essentials",
   "tags": ["subtract","remove","decrease"]
  },
  {
   "name": "arrow-up",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M64 91V35M41 58L64 35L87 58","w":10}],
   "line": ["M64 87V40M45 59L64 40L83 59"],
   "category": "essentials",
   "tags": ["navigation","north","upload"]
  },
  {
   "name": "arrow-down",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M64 36V93M41 70L64 93L87 70","w":10}],
   "line": ["M64 41V88M45 69L64 88L83 69"],
   "category": "essentials",
   "tags": ["navigation","south","download"]
  },
  {
   "name": "arrow-left",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M91 64H35M58 41L35 64L58 87","w":10}],
   "line": ["M87 64H40M59 45L40 64L59 83"],
   "category": "essentials",
   "tags": ["navigation","back","west"]
  },
  {
   "name": "arrow-right",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M36 64H93M70 41L93 64L70 87","w":10}],
   "line": ["M41 64H88M69 45L88 64L69 83"],
   "category": "essentials",
   "tags": ["navigation","next","east"]
  },
  {
   "name": "chevron-up",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M40 75L64 51L88 75","w":10}],
   "line": ["M44 73L64 53L84 73"],
   "category": "essentials",
   "tags": ["navigation","fold","north"]
  },
  {
   "name": "chevron-down",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M40 53L64 77L88 53","w":10}],
   "line": ["M44 55L64 75L84 55"],
   "category": "essentials",
   "tags": ["navigation","dropdown","south"]
  },
  {
   "name": "chevron-left",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M75 40L51 64L75 88","w":10}],
   "line": ["M73 44L53 64L73 84"],
   "category": "essentials",
   "tags": ["navigation","previous","west"]
  },
  {
   "name": "chevron-right",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M53 40L77 64L53 88","w":10}],
   "line": ["M55 44L75 64L55 84"],
   "category": "essentials",
   "tags": ["navigation","forward","east"]
  },
  {
   "name": "expand",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M56 43H43V56M72 43H85V56M43 72V85H56M72 85H85V72","w":9}],
   "line": ["M59 44H44V59M69 44H84V59M44 69V84H59M69 84H84V69"],
   "category": "essentials",
   "tags": ["fullscreen","maximize","corners"]
  },
  {
   "name": "collapse",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M58 42V58H42M70 42V58H86M42 70H58V86M86 70H70V86","w":10}],
   "line": ["M58 42V58H42M70 42V58H86M42 70H58V86M86 70H70V86"],
   "category": "essentials",
   "tags": ["exit","fullscreen","minimize"]
  },
  {
   "name": "menu",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M41 47H87M41 64H87M41 81H87","w":10}],
   "line": ["M41 47H87M41 64H87M41 81H87"],
   "category": "essentials",
   "tags": ["hamburger","list","navigation"]
  },
  {
   "name": "more-horizontal",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"type":"fill","d":"M39 64A6 6 0 1 0 51 64A6 6 0 1 0 39 64ZM58 64A6 6 0 1 0 70 64A6 6 0 1 0 58 64ZM77 64A6 6 0 1 0 89 64A6 6 0 1 0 77 64Z"}],
   "line": [],
   "line_fill": ["M42 64a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M59 64a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M76 64a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "essentials",
   "tags": ["overflow","ellipsis","options"]
  },
  {
   "name": "more-vertical",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"type":"fill","d":"M58 45A6 6 0 1 0 70 45A6 6 0 1 0 58 45ZM58 64A6 6 0 1 0 70 64A6 6 0 1 0 58 64ZM58 83A6 6 0 1 0 70 83A6 6 0 1 0 58 83Z"}],
   "line": [],
   "line_fill": ["M59 47a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M59 64a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M59 81a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "essentials",
   "tags": ["overflow","ellipsis","kebab"]
  },
  {
   "name": "refresh",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M82 50A23 23 0 1 0 84 74M83 39V52H70","w":10}],
   "line": ["M82 50A23 23 0 1 0 84 74M83 39V52H70"],
   "category": "essentials",
   "tags": ["reload","repeat","sync"]
  },
  {
   "name": "external-link",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M58 46H47Q43 46 43 51V80Q43 85 48 85H77Q82 85 82 80V69M65 63L84 44M67 44H84V61","w":10}],
   "line": ["M58 46H47Q43 46 43 51V80Q43 85 48 85H77Q82 85 82 80V69M65 63L84 44M67 44H84V61"],
   "category": "essentials",
   "tags": ["open","new","window","redirect"]
  },
  {
   "name": "link",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M58 59L67 50Q76 41 83 48Q90 55 81 64L73 72M55 56L47 64Q38 73 45 80Q52 87 61 78L70 69M56 72L72 56","w":8}],
   "line": ["M58 59L67 50Q76 41 83 48Q90 55 81 64L73 72M55 56L47 64Q38 73 45 80Q52 87 61 78L70 69M56 72L72 56"],
   "category": "essentials",
   "tags": ["chain","url","connection"]
  },
  {
   "name": "filter",
   "back": [],
   "front": ["M16 64A48 48 0 1 0 112 64A48 48 0 1 0 16 64Z"],
   "marks": [{"d":"M41 46H87L72 64V78L56 85V64Z","w":10}],
   "line": ["M41 46H87L72 64V78L56 85V64Z"],
   "category": "essentials",
   "tags": ["sort","funnel","refine"]
  },
  {
   "name": "settings",
   "back": ["M49 25Q52 24 53 20Q54 16 59 16H69Q74 16 75 20Q76 24 79 25L90 31Q94 33 98 31Q102 30 104 34L109 43Q112 48 108 51Q105 54 105 58V70Q105 74 108 77Q112 80 109 85L104 94Q102 98 98 97Q94 95 90 97L79 103Q76 104 75 108Q74 112 69 112H59Q54 112 53 108Q52 104 49 103L38 97Q34 95 30 97Q26 98 24 94L19 85Q16 80 20 77Q23 74 23 70V58Q23 54 20 51Q16 48 19 43L24 34Q26 30 30 31Q34 33 38 31Z"],
   "front": ["M28 67A34 34 0 1 0 96 67A34 34 0 1 0 28 67Z"],
   "marks": [{"type":"fill","d":"M53 67A9 9 0 1 0 71 67A9 9 0 1 0 53 67Z"}],
   "line": ["M54 19H74L78 29L90 35L101 34L109 49L103 58V70L109 79L101 94L90 93L78 99L74 109H54L50 99L38 93L27 94L19 79L25 70V58L19 49L27 34L38 35L50 29Z","M47 64a17 17 0 1 0 34 0a17 17 0 1 0 -34 0Z"],
   "category": "essentials",
   "tags": ["gear","preferences","controls"]
  },
  {
   "name": "sliders",
   "back": ["M38 21H90A20 20 0 0 1 110 41V87A20 20 0 0 1 90 107H38A20 20 0 0 1 18 87V41A20 20 0 0 1 38 21Z"],
   "front": ["M33 33H63A9 9 0 0 1 72 42V42A9 9 0 0 1 63 51H33A9 9 0 0 1 24 42V42A9 9 0 0 1 33 33Z","M65 55H95A9 9 0 0 1 104 64V64A9 9 0 0 1 95 73H65A9 9 0 0 1 56 64V64A9 9 0 0 1 65 55Z","M40 77H70A9 9 0 0 1 79 86V86A9 9 0 0 1 70 95H40A9 9 0 0 1 31 86V86A9 9 0 0 1 40 77Z"],
   "marks": [],
   "line": ["M19 41H47M73 41H109M19 64H70M94 64H109M19 87H34M58 87H109","M48 41a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z","M70 64a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z","M34 87a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z"],
   "category": "essentials",
   "tags": ["adjust","tune","equalizer"]
  },
  {
   "name": "monitor",
   "back": ["M42 21H86A18 18 0 0 1 104 39V69A18 18 0 0 1 86 87H42A18 18 0 0 1 24 69V39A18 18 0 0 1 42 21Z","M50 92H78A7 7 0 0 1 85 99V100A7 7 0 0 1 78 107H50A7 7 0 0 1 43 100V99A7 7 0 0 1 50 92Z"],
   "front": ["M33 37H95A17 17 0 0 1 112 54V77A17 17 0 0 1 95 94H33A17 17 0 0 1 16 77V54A17 17 0 0 1 33 37Z"],
   "marks": [{"d":"M47 77H81","w":10}],
   "line": ["M32 21H96Q109 21 109 34V70Q109 83 96 83H32Q19 83 19 70V34Q19 21 32 21Z","M64 84V105M43 105H85"],
   "category": "essentials",
   "tags": ["screen","desktop","display"]
  },
  {
   "name": "laptop",
   "back": ["M42 21H86A18 18 0 0 1 104 39V74A18 18 0 0 1 86 92H42A18 18 0 0 1 24 74V39A18 18 0 0 1 42 21Z"],
   "front": ["M27 73H101Q108 73 111 82L115 94Q119 107 104 107H24Q9 107 13 94L17 82Q20 73 27 73Z"],
   "marks": [{"d":"M52 90H76","w":10}],
   "line": ["M27 75V34Q27 24 37 24H91Q101 24 101 34V75","M22 75H106L111 93Q113 103 103 103H25Q15 103 17 93Z","M53 90H75"],
   "category": "essentials",
   "tags": ["notebook","computer","mac"]
  },
  {
   "name": "smartphone",
   "back": ["M52 14H76A20 20 0 0 1 96 34V94A20 20 0 0 1 76 114H52A20 20 0 0 1 32 94V34A20 20 0 0 1 52 14Z"],
   "front": ["M54 50H74A15 15 0 0 1 89 65V92A15 15 0 0 1 74 107H54A15 15 0 0 1 39 92V65A15 15 0 0 1 54 50Z"],
   "marks": [{"d":"M57 91H71","w":10}],
   "line": ["M50 17H78Q94 17 94 33V95Q94 111 78 111H50Q34 111 34 95V33Q34 17 50 17Z","M53 31H75M57 96H71"],
   "category": "essentials",
   "tags": ["mobile","iphone","handset"]
  },
  {
   "name": "tablet",
   "back": ["M40 16H88A20 20 0 0 1 108 36V92A20 20 0 0 1 88 112H40A20 20 0 0 1 20 92V36A20 20 0 0 1 40 16Z"],
   "front": ["M41 38H87A13 13 0 0 1 100 51V84A13 13 0 0 1 87 97H41A13 13 0 0 1 28 84V51A13 13 0 0 1 41 38Z"],
   "marks": [{"d":"M52 81H76","w":10}],
   "line": ["M38 18H90Q106 18 106 34V94Q106 110 90 110H38Q22 110 22 94V34Q22 18 38 18Z","M55 96H73"],
   "category": "essentials",
   "tags": ["ipad","device","touchscreen"]
  },
  {
   "name": "battery",
   "back": ["M29 34H91Q103 34 107 49H109Q115 49 115 56V72Q115 79 109 79H107Q103 94 91 94H29Q13 94 13 78V50Q13 34 29 34Z"],
   "front": ["M32 41H67A15 15 0 0 1 82 56V72A15 15 0 0 1 67 87H32A15 15 0 0 1 17 72V56A15 15 0 0 1 32 41Z"],
   "marks": [{"d":"M37 56V72M54 56V72","w":10}],
   "line": ["M31 36H91Q105 36 105 50V78Q105 92 91 92H31Q17 92 17 78V50Q17 36 31 36Z","M110 52H113V76H110","M34 51V77M50 51V77M66 51V77"],
   "category": "essentials",
   "tags": ["power","charge","energy"]
  },
  {
   "name": "keyboard",
   "back": ["M34 30H94A18 18 0 0 1 112 48V80A18 18 0 0 1 94 98H34A18 18 0 0 1 16 80V48A18 18 0 0 1 34 30Z"],
   "front": ["M33 52H95A12 12 0 0 1 107 64V82A12 12 0 0 1 95 94H33A12 12 0 0 1 21 82V64A12 12 0 0 1 33 52Z"],
   "marks": [{"d":"M37 65H40M57 65H60M77 65H80M45 80H83","w":10}],
   "line": ["M31 31H97Q112 31 112 46V82Q112 97 97 97H31Q16 97 16 82V46Q16 31 31 31Z","M36 52H39M62 52H65M88 52H91M36 71H39M55 74H89"],
   "category": "essentials",
   "tags": ["typing","keys","input"]
  },
  {
   "name": "mouse",
   "back": ["M63 14H65A31 31 0 0 1 96 45V83A31 31 0 0 1 65 114H63A31 31 0 0 1 32 83V45A31 31 0 0 1 63 14Z"],
   "front": ["M61 49H67A25 25 0 0 1 92 74V85A25 25 0 0 1 67 110H61A25 25 0 0 1 36 85V74A25 25 0 0 1 61 49Z"],
   "marks": [{"d":"M64 63V76","w":10}],
   "line": ["M62 17H66Q95 17 95 46V82Q95 111 66 111H62Q33 111 33 82V46Q33 17 62 17Z","M64 18V48M35 49H93"],
   "category": "essentials",
   "tags": ["cursor","click","pointing"]
  },
  {
   "name": "power",
   "back": ["M24 57A44 44 0 1 0 112 57A44 44 0 1 0 24 57Z"],
   "front": ["M19 70A42 42 0 1 0 103 70A42 42 0 1 0 19 70Z"],
   "marks": [{"d":"M61 47V68M47 59A19 19 0 1 0 75 59","w":9}],
   "line": ["M64 17V57M40 33A44 44 0 1 0 88 33"],
   "category": "essentials",
   "tags": ["standby","on","off"]
  },
  {
   "name": "lightbulb",
   "back": ["M61 66H67A12 12 0 0 1 79 78V101A12 12 0 0 1 67 113H61A12 12 0 0 1 49 101V78A12 12 0 0 1 61 66Z"],
   "front": ["M64 15C39 15 25 32 25 51C25 67 38 75 44 88Q47 95 56 95H72Q81 95 84 88C90 75 103 67 103 51C103 32 89 15 64 15Z"],
   "marks": [{"d":"M51 58L64 71L77 58M64 71V82","w":10}],
   "line": ["M64 17C40 17 27 32 27 51C27 68 41 77 46 88H82C87 77 101 68 101 51C101 32 88 17 64 17Z","M48 101H80M56 111H72"],
   "category": "essentials",
   "tags": ["idea","tip","brightness"]
  },
  {
   "name": "lock",
   "back": ["M35 69V43C35 26 47 15 64 15S93 26 93 43V69H77V43C77 35 73 31 64 31S51 35 51 43V69Z"],
   "front": ["M39 51H89A19 19 0 0 1 108 70V94A19 19 0 0 1 89 113H39A19 19 0 0 1 20 94V70A19 19 0 0 1 39 51Z"],
   "marks": [{"d":"M64 74V91","w":10}],
   "line": ["M39 53H89Q106 53 106 70V92Q106 109 89 109H39Q22 109 22 92V70Q22 53 39 53Z","M38 53V43A26 26 0 0 1 90 43V53M64 73V91"],
   "category": "essentials",
   "tags": ["secure","private","password"]
  },
  {
   "name": "unlock",
   "back": ["M35 70V43C35 26 48 15 65 15C78 15 89 23 93 35Q95 43 87 46Q80 48 77 40C75 34 71 31 65 31Q51 31 51 43V70Z"],
   "front": ["M39 51H89A19 19 0 0 1 108 70V94A19 19 0 0 1 89 113H39A19 19 0 0 1 20 94V70A19 19 0 0 1 39 51Z"],
   "marks": [{"d":"M64 74V91","w":10}],
   "line": ["M39 53H89Q106 53 106 70V92Q106 109 89 109H39Q22 109 22 92V70Q22 53 39 53Z","M38 53V43A26 26 0 0 1 88 34M64 73V91"],
   "category": "essentials",
   "tags": ["open","security","access"]
  },
  {
   "name": "shield",
   "back": ["M57 17Q64 14 71 17L103 30Q110 33 110 41V63Q110 93 71 112Q64 116 57 112Q18 93 18 63V41Q18 33 25 30Z"],
   "front": ["M35 65a29 29 0 1 0 58 0a29 29 0 1 0 -58 0Z"],
   "marks": [{"d":"M64 53V75","w":10}],
   "line": ["M57 17Q64 14 71 17L103 30Q110 33 110 41V63Q110 93 71 112Q64 116 57 112Q18 93 18 63V41Q18 33 25 30Z","M64 53V75"],
   "category": "essentials",
   "tags": ["defense","protection","security"]
  },
  {
   "name": "shield-check",
   "back": ["M57 17Q64 14 71 17L103 30Q110 33 110 41V63Q110 93 71 112Q64 116 57 112Q18 93 18 63V41Q18 33 25 30Z"],
   "front": ["M35 65a29 29 0 1 0 58 0a29 29 0 1 0 -58 0Z"],
   "marks": [{"d":"M51 66L60 75L77 57","w":10}],
   "line": ["M57 17Q64 14 71 17L103 30Q110 33 110 41V63Q110 93 71 112Q64 116 57 112Q18 93 18 63V41Q18 33 25 30Z","M51 66L60 75L77 57"],
   "category": "essentials",
   "tags": ["verified","safety","trusted"]
  },
  {
   "name": "shield-alert",
   "back": ["M57 17Q64 14 71 17L103 30Q110 33 110 41V63Q110 93 71 112Q64 116 57 112Q18 93 18 63V41Q18 33 25 30Z"],
   "front": ["M35 65a29 29 0 1 0 58 0a29 29 0 1 0 -58 0Z"],
   "marks": [{"d":"M64 52V65M64 79H64.1","w":10}],
   "line": ["M57 17Q64 14 71 17L103 30Q110 33 110 41V63Q110 93 71 112Q64 116 57 112Q18 93 18 63V41Q18 33 25 30Z","M64 52V65M64 79H64.1"],
   "category": "essentials",
   "tags": ["warning","security","risk"]
  },
  {
   "name": "key",
   "back": ["M58 58L89 27Q97 19 105 26L112 33Q117 39 111 45L107 49H96V60H85L75 70Z"],
   "front": ["M14 74a33 33 0 1 0 66 0a33 33 0 1 0 -66 0Z"],
   "marks": [{"d":"M39 76a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z","w":10}],
   "line": ["M64 57L94 27Q98 23 102 27L111 36Q115 40 110 45L102 53H94V63H84L72 75A29 29 0 1 1 64 57Z","M38 81a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z"],
   "category": "essentials",
   "tags": ["access","password","unlock"]
  },
  {
   "name": "globe",
   "back": ["M20 61A47 47 0 1 0 114 61A47 47 0 1 0 20 61Z"],
   "front": ["M18 69A40 40 0 1 0 98 69A40 40 0 1 0 18 69Z"],
   "marks": [{"d":"M58 42C43 56 43 82 58 96C73 82 73 56 58 42ZM33 69H83","w":8}],
   "line": ["M17 64a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z","M17 64H111","M64 17C36 42 36 86 64 111C92 86 92 42 64 17Z"],
   "category": "essentials",
   "tags": ["world","browser","web"]
  },
  {
   "name": "compass",
   "back": ["M25 59A44 44 0 1 0 113 59A44 44 0 1 0 25 59Z"],
   "front": ["M17 69A41 41 0 1 0 99 69A41 41 0 1 0 17 69Z"],
   "marks": [{"type":"fill","d":"M72 49Q78 46 76 53L66 76Q65 79 62 80L42 90Q37 92 39 86L49 63Q50 61 52 60Z"}],
   "line": ["M17 64a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z","M83 45L73 73L45 83L55 55Z"],
   "category": "essentials",
   "tags": ["navigate","direction","travel"]
  },
  {
   "name": "map",
   "back": ["M24 38L48 23Q52 20 57 23L80 34L101 23Q112 18 112 31V87Q112 96 104 100L85 110Q81 113 76 110L48 97L27 108Q16 113 16 100V49Q16 42 24 38Z"],
   "front": ["M28 63L47 53Q53 50 58 53L80 65L99 56Q108 52 108 63V88Q108 95 100 99L84 107Q80 109 75 106L48 94L28 104Q20 108 20 98V76Q20 68 28 63Z"],
   "marks": [{"d":"M49 68V82M80 78V92","w":10}],
   "line": ["M18 42L48 24L80 38L110 24V89L80 104L48 90L18 104Z","M48 24V90M80 38V104"],
   "category": "essentials",
   "tags": ["directions","travel","guide"]
  },
  {
   "name": "map-pin",
   "back": ["M64 15C42 15 26 32 26 52C26 80 51 103 59 111Q64 116 69 111C77 103 102 80 102 52C102 32 86 15 64 15Z"],
   "front": ["M36 52a28 28 0 1 0 56 0a28 28 0 1 0 -56 0Z"],
   "marks": [{"d":"M54 52a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z","w":10}],
   "line": ["M64 15C42 15 26 32 26 52C26 80 51 103 59 111Q64 116 69 111C77 103 102 80 102 52C102 32 86 15 64 15Z","M51 52a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z"],
   "category": "essentials",
   "tags": ["location","marker","place"]
  },
  {
   "name": "flag",
   "back": ["M33 15H33A8 8 0 0 1 41 23V105A8 8 0 0 1 33 113H33A8 8 0 0 1 25 105V23A8 8 0 0 1 33 15Z"],
   "front": ["M39 23H82Q88 23 93 27L104 35Q109 39 108 44V68Q108 77 99 77H83Q76 77 69 72L63 68H39Q33 68 33 62V30Q33 23 39 23Z"],
   "marks": [{"d":"M55 45H78","w":8}],
   "line": ["M32 109V22H94Q105 22 105 34V65Q105 75 94 75H75L57 66H32"],
   "category": "essentials",
   "tags": ["report","milestone","marker"]
  },
  {
   "name": "eye",
   "back": ["M17 58C41 25 87 25 111 58Q115 64 111 70C87 103 41 103 17 70Q13 64 17 58Z"],
   "front": ["M36 64a28 28 0 1 0 56 0a28 28 0 1 0 -56 0Z"],
   "marks": [{"d":"M54 64a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z","w":10}],
   "line": ["M17 64Q64 7 111 64Q64 121 17 64Z","M49 64a15 15 0 1 0 30 0a15 15 0 1 0 -30 0Z"],
   "category": "essentials",
   "tags": ["visible","view","preview"]
  },
  {
   "name": "eye-off",
   "back": ["M22 55Q64 19 106 55Q114 64 106 73Q64 109 22 73Q14 64 22 55Z"],
   "front": ["M33 62A29 29 0 1 0 91 62A29 29 0 1 0 33 62Z"],
   "marks": [{"d":"M48 48L76 76","w":10},{"d":"M62 51Q69 51 73 59","w":7}],
   "line": ["M18 65Q32 47 48 42M64 40Q89 40 110 63Q105 70 97 76M82 85Q48 101 18 65M22 22L106 106"],
   "category": "essentials",
   "tags": ["hide","invisible","privacy"]
  },
  {
   "name": "message-text",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M33 69H77M33 85H61","w":10}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M42 67H86M42 83H70"],
   "category": "communication",
   "tags": ["sms","conversation","comment"]
  },
  {
   "name": "message-add",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M37 77H73M55 59V95","w":10}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M46 75H82M64 57V93"],
   "category": "communication",
   "tags": ["new","compose","conversation"]
  },
  {
   "name": "message-check",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M38 78L50 90L72 66","w":10}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M47 76L59 88L81 64"],
   "category": "communication",
   "tags": ["read","delivered","receipt"]
  },
  {
   "name": "message-alert",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M55 63V79M55 91H55","w":10}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M64 61V77M64 89H64.1"],
   "category": "communication",
   "tags": ["urgent","comment","attention"]
  },
  {
   "name": "message-question",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M44 67Q45 60 55 60Q66 60 66 69Q66 74 59 78Q55 80 55 83M55 93H55.1","w":8}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M52 67Q53 59 64 59Q76 59 76 68Q76 74 68 78Q64 80 64 83M64 91H64.1"],
   "category": "communication",
   "tags": ["support","help","question"]
  },
  {
   "name": "message-reply",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M52 65L40 77L52 89M41 77H63Q74 77 74 89","w":10}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M61 63L49 75L61 87M50 75H72Q83 75 83 87"],
   "category": "communication",
   "tags": ["answer","response","comment"]
  },
  {
   "name": "message-forward",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M58 65L70 77L58 89M69 77H47Q36 77 36 89","w":10}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M67 63L79 75L67 87M78 75H56Q45 75 45 87"],
   "category": "communication",
   "tags": ["share","conversation","send"]
  },
  {
   "name": "message-heart",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M55 89Q34 79 39 68Q45 60 55 70Q65 60 71 68Q76 79 55 89Z","w":10}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M64 87Q43 77 48 66Q54 58 64 68Q74 58 80 66Q85 77 64 87Z"],
   "category": "communication",
   "tags": ["reaction","love","comment"]
  },
  {
   "name": "message-voice",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M35 73V83M45 67V89M55 63V93M65 67V89M75 73V83","w":7}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M42 70V80M53 64V86M64 59V91M75 64V86M86 70V80"],
   "category": "communication",
   "tags": ["audio","note","speech"]
  },
  {
   "name": "message-code",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M45 67L34 77L45 87M65 67L76 77L65 87M58 65L52 89","w":8}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M54 65L43 75L54 85M74 65L85 75L74 85M67 63L61 87"],
   "category": "communication",
   "tags": ["developer","chat","snippet"]
  },
  {
   "name": "message-typing",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"type":"fill","d":"M30 79A6 6 0 1 0 42 79A6 6 0 1 0 30 79ZM48 79A6 6 0 1 0 60 79A6 6 0 1 0 48 79ZM66 79A6 6 0 1 0 78 79A6 6 0 1 0 66 79Z"}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z"],
   "line_fill": ["M41 75a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M59 75a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M77 75a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "communication",
   "tags": ["ellipsis","writing","dots"]
  },
  {
   "name": "messages",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M38 70H72M38 86H63","w":10}],
   "line": ["M35 40H66Q86 40 86 60V78Q86 97 66 97H47L20 109V93Q17 87 17 78V60Q17 40 35 40Z","M66 20H91Q110 20 110 39V57Q110 68 101 75"],
   "category": "communication",
   "tags": ["threads","discussions","bubbles"]
  },
  {
   "name": "mail",
   "back": ["M35 24H93A19 19 0 0 1 112 43V80A19 19 0 0 1 93 99H35A19 19 0 0 1 16 80V43A19 19 0 0 1 35 24Z"],
   "front": ["M27 45L58 63Q64 67 70 63L101 45Q112 39 112 52V91Q112 109 94 109H34Q16 109 16 91V52Q16 39 27 45Z"],
   "marks": [{"d":"M39 82H61","w":9}],
   "line": ["M33 33H95Q111 33 111 49V79Q111 95 95 95H33Q17 95 17 79V49Q17 33 33 33Z","M22 40L58 67Q64 72 70 67L106 40"],
   "category": "communication",
   "tags": ["email","envelope","inbox"]
  },
  {
   "name": "mail-open",
   "back": ["M20 60V49Q20 43 25 39L56 19Q64 14 72 19L103 39Q108 43 108 49V86Q108 99 94 99H34Q20 99 20 86Z"],
   "front": ["M29 52L58 70Q64 74 70 70L99 52Q112 44 112 58V91Q112 111 92 111H36Q16 111 16 91V58Q16 44 29 52Z"],
   "marks": [{"d":"M52 89H76","w":9}],
   "line": ["M18 54L64 18L110 54V92Q110 108 94 108H34Q18 108 18 92Z","M19 56L64 81L109 56"],
   "category": "communication",
   "tags": ["envelope","letter","read"]
  },
  {
   "name": "mail-check",
   "back": ["M35 24H93A19 19 0 0 1 112 43V80A19 19 0 0 1 93 99H35A19 19 0 0 1 16 80V43A19 19 0 0 1 35 24Z"],
   "front": ["M27 45L58 63Q64 67 70 63L101 45Q112 39 112 52V91Q112 109 94 109H34Q16 109 16 91V52Q16 39 27 45Z"],
   "marks": [{"d":"M47 82L58 93L82 72","w":9}],
   "line": ["M33 33H95Q111 33 111 49V79Q111 95 95 95H33Q17 95 17 79V49Q17 33 33 33Z","M22 40L58 67Q64 72 70 67L106 40","M48 81L58 90L77 76"],
   "category": "communication",
   "tags": ["email","delivered","verified"]
  },
  {
   "name": "send",
   "back": ["M23 54L103 20Q113 16 111 28L104 98Q103 109 94 103L74 87L56 106Q50 112 46 104L41 77L23 69Q12 64 23 54Z"],
   "front": ["M28 53L98 24Q107 20 103 28L58 80Q53 85 47 81L28 72Q16 65 28 53Z"],
   "marks": [],
   "line": ["M17 63L109 20L99 109L69 85L50 109L43 79Z","M43 79L101 29M50 109L69 85"],
   "category": "communication",
   "tags": ["paper","plane","message","dispatch"]
  },
  {
   "name": "phone",
   "back": ["M23 27L37 17Q45 11 52 20L62 35Q68 43 60 50L53 56Q58 69 72 76L80 68Q87 61 95 67L109 79Q117 86 109 95L99 107Q90 116 76 111C47 101 26 80 16 52Q11 37 23 27Z"],
   "front": ["M21 30Q24 26 36 18Q45 12 53 23L62 36Q68 44 60 51L50 60Q45 64 40 60L23 48Q14 42 21 30Z"],
   "marks": [],
   "line": ["M23 27L37 17Q45 11 52 20L62 35Q68 43 60 50L53 56Q58 69 72 76L80 68Q87 61 95 67L109 79Q117 86 109 95L99 107Q90 116 76 111C47 101 26 80 16 52Q11 37 23 27Z"],
   "category": "communication",
   "tags": ["call","handset","telephone"]
  },
  {
   "name": "phone-incoming",
   "back": ["M23 27L37 17Q45 11 52 20L62 35Q68 43 60 50L53 56Q58 69 72 76L80 68Q87 61 95 67L109 79Q117 86 109 95L99 107Q90 116 76 111C47 101 26 80 16 52Q11 37 23 27Z"],
   "front": ["M48 51A30 30 0 1 0 108 51A30 30 0 1 0 48 51Z"],
   "marks": [{"d":"M87 41L70 58M70 46V58H82","w":8}],
   "line": ["M24 28L38 20Q45 15 52 25L59 35Q64 42 57 49L50 56Q56 72 73 79L81 70Q87 65 94 71L105 80Q113 87 106 94L98 104Q91 112 79 108Q39 96 19 54Q13 41 24 28Z","M104 22L75 49M75 27V49H97"],
   "category": "communication",
   "tags": ["call","receive","inbound"]
  },
  {
   "name": "phone-outgoing",
   "back": ["M23 27L37 17Q45 11 52 20L62 35Q68 43 60 50L53 56Q58 69 72 76L80 68Q87 61 95 67L109 79Q117 86 109 95L99 107Q90 116 76 111C47 101 26 80 16 52Q11 37 23 27Z"],
   "front": ["M48 51A30 30 0 1 0 108 51A30 30 0 1 0 48 51Z"],
   "marks": [{"d":"M70 59L87 42M75 42H87V54","w":8}],
   "line": ["M25 29L39 21Q45 17 51 25L59 35Q64 42 57 49L50 56Q56 72 73 79L81 70Q87 65 94 71L105 80Q113 87 106 94L98 104Q91 112 79 108Q39 96 19 54Q13 41 25 29Z","M75 49L104 22M83 22H104V43"],
   "category": "communication",
   "tags": ["call","dial","outbound"]
  },
  {
   "name": "phone-missed",
   "back": ["M23 27L37 17Q45 11 52 20L62 35Q68 43 60 50L53 56Q58 69 72 76L80 68Q87 61 95 67L109 79Q117 86 109 95L99 107Q90 116 76 111C47 101 26 80 16 52Q11 37 23 27Z"],
   "front": ["M48 51A30 30 0 1 0 108 51A30 30 0 1 0 48 51Z"],
   "marks": [{"d":"M71 44L85 58M85 44L71 58","w":8}],
   "line": ["M24 28L39 20Q45 16 51 24L59 35Q64 42 57 49L50 56Q56 72 73 79L81 70Q87 65 94 71L105 80Q113 87 106 94L98 104Q91 112 79 108Q39 96 19 54Q13 41 24 28Z","M78 25L103 48M103 25L78 48"],
   "category": "communication",
   "tags": ["unanswered","call","missed"]
  },
  {
   "name": "microphone",
   "back": ["M22 55Q22 49 29 49Q36 49 36 55V64C36 78 46 90 56 91V80Q56 73 64 73Q72 73 72 80V91C82 90 92 78 92 64V55Q92 49 99 49Q106 49 106 55V64A42 42 0 0 1 72 105V108Q72 115 64 115Q56 115 56 108V105A42 42 0 0 1 22 64Z"],
   "front": ["M64 15H64A25 25 0 0 1 89 40V66A25 25 0 0 1 64 91H64A25 25 0 0 1 39 66V40A25 25 0 0 1 64 15Z"],
   "marks": [{"d":"M56 45H72M56 60H72","w":8}],
   "line": ["M64 17H64Q83 17 83 36V63Q83 82 64 82H64Q45 82 45 63V36Q45 17 64 17Z","M27 60V64A37 37 0 0 0 101 64V60M64 101V111"],
   "category": "communication",
   "tags": ["record","audio","mic"]
  },
  {
   "name": "volume-high",
   "back": ["M29 43H42L68 23Q77 17 77 28V101Q77 111 68 105L42 85H29Q17 85 17 73V55Q17 43 29 43Z","M83 43Q87 39 91 43Q110 64 91 85Q87 89 83 85Q79 81 83 77Q95 64 83 51Q79 47 83 43Z","M95 32Q99 28 103 32Q126 64 103 96Q99 100 95 96Q92 92 95 88Q113 64 95 40Q92 36 95 32Z"],
   "front": ["M31 46H48A11 11 0 0 1 59 57V71A11 11 0 0 1 48 82H31A11 11 0 0 1 20 71V57A11 11 0 0 1 31 46Z"],
   "marks": [],
   "line": ["M29 43H42L68 23Q77 17 77 28V101Q77 111 68 105L42 85H29Q17 85 17 73V55Q17 43 29 43Z","M88 48Q103 64 88 80M100 36Q121 64 100 92"],
   "category": "communication",
   "tags": ["speaker","loud","sound"]
  },
  {
   "name": "volume-low",
   "back": ["M34 43H47L73 23Q82 17 82 28V101Q82 111 73 105L47 85H34Q22 85 22 73V55Q22 43 34 43Z","M89 46Q94 42 98 46Q115 64 98 82Q94 86 89 82Q85 78 90 73Q99 64 90 55Q85 50 89 46Z"],
   "front": ["M36 46H53A11 11 0 0 1 64 57V71A11 11 0 0 1 53 82H36A11 11 0 0 1 25 71V57A11 11 0 0 1 36 46Z"],
   "marks": [],
   "line": ["M29 43H42L68 23Q77 17 77 28V101Q77 111 68 105L42 85H29Q17 85 17 73V55Q17 43 29 43Z","M89 50Q105 64 89 78"],
   "category": "communication",
   "tags": ["speaker","quiet","sound"]
  },
  {
   "name": "volume-off",
   "back": ["M29 43H42L68 23Q77 17 77 28V101Q77 111 68 105L42 85H29Q17 85 17 73V55Q17 43 29 43Z"],
   "front": ["M53 64A28 28 0 1 0 109 64A28 28 0 1 0 53 64Z"],
   "marks": [{"d":"M73 56L89 72M89 56L73 72","w":8}],
   "line": ["M29 43H42L68 23Q77 17 77 28V101Q77 111 68 105L42 85H29Q17 85 17 73V55Q17 43 29 43Z","M88 52L110 76M110 52L88 76"],
   "category": "communication",
   "tags": ["speaker","mute","silent"]
  },
  {
   "name": "headphones",
   "back": ["M17 67C17 37 36 18 64 18S111 37 111 67V87H97V67C97 46 85 32 64 32S31 46 31 67V87H17Z"],
   "front": ["M30 63H34A15 15 0 0 1 49 78V93A15 15 0 0 1 34 108H30A15 15 0 0 1 15 93V78A15 15 0 0 1 30 63Z","M94 63H98A15 15 0 0 1 113 78V93A15 15 0 0 1 98 108H94A15 15 0 0 1 79 93V78A15 15 0 0 1 94 63Z"],
   "marks": [],
   "line": ["M19 74V64A45 45 0 0 1 109 64V74","M30 66H34Q47 66 47 79V93Q47 106 34 106H30Q17 106 17 93V79Q17 66 30 66Z","M94 66H98Q111 66 111 79V93Q111 106 98 106H94Q81 106 81 93V79Q81 66 94 66Z"],
   "category": "communication",
   "tags": ["listen","music","audio"]
  },
  {
   "name": "wifi",
   "back": ["M18 47Q64 5 110 47Q116 53 110 59Q104 66 98 60Q64 29 30 60Q24 66 18 59Q12 53 18 47Z"],
   "front": ["M32 54Q64 25 96 54Q103 61 97 68Q91 75 84 68Q64 50 44 68Q37 75 31 68Q25 61 32 54Z","M49 92A15 15 0 1 0 79 92A15 15 0 1 0 49 92Z"],
   "marks": [],
   "line": ["M17 44Q64 7 111 44M32 63Q64 38 96 63M47 82Q64 69 81 82"],
   "line_fill": ["M58 102a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z"],
   "category": "communication",
   "tags": ["wireless","internet","signal"]
  },
  {
   "name": "antenna",
   "back": ["M29 20Q5 53 29 86L41 77Q24 53 41 29Z","M99 20Q123 53 99 86L87 77Q104 53 87 29Z","M64 49H64A9 9 0 0 1 73 58V99A9 9 0 0 1 64 108H64A9 9 0 0 1 55 99V58A9 9 0 0 1 64 49Z"],
   "front": ["M35 60A29 29 0 1 0 93 60A29 29 0 1 0 35 60Z"],
   "marks": [{"type":"fill","d":"M55 60A9 9 0 1 0 73 60A9 9 0 1 0 55 60Z"}],
   "line": ["M50 54a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z","M64 69V109M32 32Q15 54 32 76M96 32Q113 54 96 76"],
   "category": "communication",
   "tags": ["broadcast","radio","signal"]
  },
  {
   "name": "rss",
   "back": ["M38 17H90A22 22 0 0 1 112 39V89A22 22 0 0 1 90 111H38A22 22 0 0 1 16 89V39A22 22 0 0 1 38 17Z"],
   "front": ["M37 43H78A19 19 0 0 1 97 62V91A19 19 0 0 1 78 110H37A19 19 0 0 1 18 91V62A19 19 0 0 1 37 43Z"],
   "marks": [{"d":"M39 61Q69 63 78 89","w":8},{"type":"fill","d":"M35 85A7 7 0 1 0 49 85A7 7 0 1 0 35 85Z"}],
   "line": ["M20 24A85 85 0 0 1 105 109M20 51A58 58 0 0 1 78 109"],
   "line_fill": ["M17 104a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z"],
   "category": "communication",
   "tags": ["feed","broadcast","subscribe"]
  },
  {
   "name": "megaphone",
   "back": ["M38 52L84 20Q91 15 95 22L111 70Q115 79 105 80L55 82L64 99Q68 107 60 109Q53 111 49 104L38 85Z"],
   "front": ["M31 45L46 39Q52 37 55 44L65 73Q67 81 59 83L45 88Q29 93 21 77L17 67Q12 52 31 45Z"],
   "marks": [],
   "line": ["M47 48L87 23L109 82L62 86L47 92Q29 99 22 82L18 72Q14 59 29 54Z","M47 48L62 86M42 95L50 109H64L57 90"],
   "category": "communication",
   "tags": ["announcement","broadcast","news"]
  },
  {
   "name": "video",
   "back": ["M77 54L100 38Q112 30 112 46V82Q112 98 100 90L77 74Z"],
   "front": ["M33 34H75A17 17 0 0 1 92 51V77A17 17 0 0 1 75 94H33A17 17 0 0 1 16 77V51A17 17 0 0 1 33 34Z"],
   "marks": [{"type":"fill","d":"M43 51Q43 48 47 50L65 61Q70 64 65 67L47 78Q43 80 43 76Z"}],
   "line": ["M34 35H71Q87 35 87 51V77Q87 93 71 93H34Q18 93 18 77V51Q18 35 34 35Z","M87 54L109 39V89L87 74"],
   "category": "communication",
   "tags": ["video","call","camera"]
  },
  {
   "name": "chat-bolt",
   "back": ["M76 14C96 14 112 30 112 50C112 59 109 66 104 72L110 85C112 89 109 91 105 90L90 84C86 85 81 86 76 86C56 86 40 70 40 50S56 14 76 14Z"],
   "front": ["M54 40C78 40 98 56 98 77S78 114 54 114Q42 114 33 109L22 113Q13 116 16 106L21 95Q14 87 14 77C14 56 30 40 54 40Z"],
   "marks": [{"d":"M58 57L41 78H55L52 95L69 72H56Z","type":"fill"}],
   "line": ["M38 20H83Q109 20 109 45V72Q109 101 83 101H55L31 110Q22 113 22 104V87Q16 81 16 69V45Q16 20 38 20Z","M67 55L50 76H64L61 93L78 70H65Z"],
   "category": "communication",
   "tags": ["instant","fast","messaging"]
  },
  {
   "name": "user",
   "back": ["M44 38A23 23 0 1 0 90 38A23 23 0 1 0 44 38Z","M31 96C31 75 47 65 67 65S107 75 107 96Q107 106 93 106H45Q31 106 31 96Z"],
   "front": ["M18 100C18 79 34 67 54 67S90 79 90 100Q90 112 76 112H32Q18 112 18 100Z"],
   "marks": [],
   "line": ["M37 37a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z","M18 108V99C18 79 34 68 57 68S96 79 96 99V108"],
   "category": "people",
   "tags": ["profile","account","person"]
  },
  {
   "name": "user-add",
   "back": ["M29 38A22 22 0 1 0 73 38A22 22 0 1 0 29 38Z","M16 100C16 79 32 66 51 66S88 79 88 100Q88 111 75 111H29Q16 111 16 100Z"],
   "front": ["M57 82A28 28 0 1 0 113 82A28 28 0 1 0 57 82Z"],
   "marks": [{"d":"M75 82H95M85 72V92","w":8}],
   "line": ["M39 36a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M18 107V99Q18 76 45 69","M71 84a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z","M82 84H102M92 74V94"],
   "category": "people",
   "tags": ["invite","signup","follow"]
  },
  {
   "name": "user-remove",
   "back": ["M29 38A22 22 0 1 0 73 38A22 22 0 1 0 29 38Z","M16 100C16 79 32 66 51 66S88 79 88 100Q88 111 75 111H29Q16 111 16 100Z"],
   "front": ["M57 82A28 28 0 1 0 113 82A28 28 0 1 0 57 82Z"],
   "marks": [{"d":"M75 82H95","w":8}],
   "line": ["M39 36a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M18 107V99Q18 76 45 69","M71 84a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z","M82 84H102"],
   "category": "people",
   "tags": ["unfollow","delete","account"]
  },
  {
   "name": "user-check",
   "back": ["M29 38A22 22 0 1 0 73 38A22 22 0 1 0 29 38Z","M16 100C16 79 32 66 51 66S88 79 88 100Q88 111 75 111H29Q16 111 16 100Z"],
   "front": ["M57 82A28 28 0 1 0 113 82A28 28 0 1 0 57 82Z"],
   "marks": [{"d":"M75 82L82 89L95 75","w":8}],
   "line": ["M39 36a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M18 107V99Q18 76 45 69","M71 84a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z","M82 84L89 91L102 77"],
   "category": "people",
   "tags": ["verified","approve","profile"]
  },
  {
   "name": "user-close",
   "back": ["M29 38A22 22 0 1 0 73 38A22 22 0 1 0 29 38Z","M16 100C16 79 32 66 51 66S88 79 88 100Q88 111 75 111H29Q16 111 16 100Z"],
   "front": ["M57 82A28 28 0 1 0 113 82A28 28 0 1 0 57 82Z"],
   "marks": [{"d":"M78 75L92 89M92 75L78 89","w":8}],
   "line": ["M39 36a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M18 107V99Q18 76 45 69","M71 84a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z","M85 77L99 91M99 77L85 91"],
   "category": "people",
   "tags": ["block","dismiss","profile"]
  },
  {
   "name": "user-heart",
   "back": ["M29 38A22 22 0 1 0 73 38A22 22 0 1 0 29 38Z","M16 100C16 79 32 66 51 66S88 79 88 100Q88 111 75 111H29Q16 111 16 100Z"],
   "front": ["M57 82A28 28 0 1 0 113 82A28 28 0 1 0 57 82Z"],
   "marks": [{"d":"M85 91Q69 82 75 75Q79 71 85 77Q91 71 95 75Q101 82 85 91Z","w":8}],
   "line": ["M39 36a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M18 107V99Q18 76 45 69","M71 84a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z","M92 93Q76 84 82 77Q86 73 92 79Q98 73 102 77Q108 84 92 93Z"],
   "category": "people",
   "tags": ["favorite","follow","love"]
  },
  {
   "name": "user-alert",
   "back": ["M29 38A22 22 0 1 0 73 38A22 22 0 1 0 29 38Z","M16 100C16 79 32 66 51 66S88 79 88 100Q88 111 75 111H29Q16 111 16 100Z"],
   "front": ["M57 82A28 28 0 1 0 113 82A28 28 0 1 0 57 82Z"],
   "marks": [{"d":"M85 72V82M85 92H85","w":8}],
   "line": ["M39 36a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M18 107V99Q18 76 45 69","M71 84a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z","M92 74V84M92 94H92.1"],
   "category": "people",
   "tags": ["account","status","warning"]
  },
  {
   "name": "user-clock",
   "back": ["M29 38A22 22 0 1 0 73 38A22 22 0 1 0 29 38Z","M16 100C16 79 32 66 51 66S88 79 88 100Q88 111 75 111H29Q16 111 16 100Z"],
   "front": ["M57 82A28 28 0 1 0 113 82A28 28 0 1 0 57 82Z"],
   "marks": [{"d":"M85 73V82L92 87","w":8}],
   "line": ["M39 36a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M18 107V99Q18 76 45 69","M71 84a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z","M92 75V84L99 89"],
   "category": "people",
   "tags": ["recent","profile","activity"]
  },
  {
   "name": "user-search",
   "back": ["M29 38A22 22 0 1 0 73 38A22 22 0 1 0 29 38Z","M16 100C16 79 32 66 51 66S88 79 88 100Q88 111 75 111H29Q16 111 16 100Z"],
   "front": ["M57 82A28 28 0 1 0 113 82A28 28 0 1 0 57 82Z"],
   "marks": [{"d":"M91 86L96 91M79 74A7 7 0 1 0 92 81A7 7 0 1 0 79 74Z","w":8}],
   "line": ["M39 36a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M18 107V99Q18 76 45 69","M71 84a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z","M98 88L103 93M86 76A7 7 0 1 0 99 83A7 7 0 1 0 86 76Z"],
   "category": "people",
   "tags": ["find","member","contact"]
  },
  {
   "name": "user-lock",
   "back": ["M29 38A22 22 0 1 0 73 38A22 22 0 1 0 29 38Z","M16 100C16 79 32 66 51 66S88 79 88 100Q88 111 75 111H29Q16 111 16 100Z"],
   "front": ["M57 82A28 28 0 1 0 113 82A28 28 0 1 0 57 82Z"],
   "marks": [{"d":"M78 81V77A7 7 0 0 1 92 77V81M76 81H94V92H76Z","w":7}],
   "line": ["M39 36a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M18 107V99Q18 76 45 69","M71 84a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z","M85 83V79A7 7 0 0 1 99 79V83M83 83H101V94H83Z"],
   "category": "people",
   "tags": ["private","secure","profile"]
  },
  {
   "name": "smile",
   "back": ["M28 56A42 42 0 1 0 112 56A42 42 0 1 0 28 56Z"],
   "front": ["M15 70A42 42 0 1 0 99 70A42 42 0 1 0 15 70Z"],
   "marks": [{"d":"M38 77Q57 98 76 77","w":10},{"type":"fill","d":"M32 59A6 6 0 1 0 44 59A6 6 0 1 0 32 59ZM70 59A6 6 0 1 0 82 59A6 6 0 1 0 70 59Z"}],
   "line": ["M16 63a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M45 76Q64 97 83 76"],
   "line_fill": ["M37 55a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M81 55a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "people",
   "tags": ["happy","emoji","joy"]
  },
  {
   "name": "frown",
   "back": ["M28 56A42 42 0 1 0 112 56A42 42 0 1 0 28 56Z"],
   "front": ["M15 70A42 42 0 1 0 99 70A42 42 0 1 0 15 70Z"],
   "marks": [{"d":"M38 90Q57 69 76 90","w":10},{"type":"fill","d":"M32 59A6 6 0 1 0 44 59A6 6 0 1 0 32 59ZM70 59A6 6 0 1 0 82 59A6 6 0 1 0 70 59Z"}],
   "line": ["M16 63a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M45 89Q64 68 83 89"],
   "line_fill": ["M37 55a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M81 55a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "people",
   "tags": ["sad","emoji","unhappy"]
  },
  {
   "name": "meh",
   "back": ["M28 56A42 42 0 1 0 112 56A42 42 0 1 0 28 56Z"],
   "front": ["M15 70A42 42 0 1 0 99 70A42 42 0 1 0 15 70Z"],
   "marks": [{"d":"M42 83H72","w":10},{"type":"fill","d":"M32 59A6 6 0 1 0 44 59A6 6 0 1 0 32 59ZM70 59A6 6 0 1 0 82 59A6 6 0 1 0 70 59Z"}],
   "line": ["M16 63a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M49 82H79"],
   "line_fill": ["M37 55a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M81 55a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "people",
   "tags": ["neutral","emoji","emotion"]
  },
  {
   "name": "laugh",
   "back": ["M28 56A42 42 0 1 0 112 56A42 42 0 1 0 28 56Z"],
   "front": ["M15 70A42 42 0 1 0 99 70A42 42 0 1 0 15 70Z"],
   "marks": [{"d":"M32 59Q37 51 42 59M72 59Q77 51 82 59","w":8},{"type":"fill","d":"M42 77H72Q73 77 72 80Q67 94 57 94Q47 94 42 80Q41 77 42 77Z"}],
   "line": ["M16 63a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M46 77H82Q77 94 64 94Q51 94 46 77Z","M37 57Q41 50 46 57M82 57Q87 50 91 57"],
   "category": "people",
   "tags": ["joy","tears","funny"]
  },
  {
   "name": "wink",
   "back": ["M28 56A42 42 0 1 0 112 56A42 42 0 1 0 28 56Z"],
   "front": ["M15 70A42 42 0 1 0 99 70A42 42 0 1 0 15 70Z"],
   "marks": [{"type":"fill","d":"M33 60A6 6 0 1 0 45 60A6 6 0 1 0 33 60Z"},{"d":"M71 60Q76 54 81 60","w":8},{"d":"M42 80Q57 96 73 80","w":9}],
   "line": ["M16 63a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M47 78Q64 93 81 78","M76 57Q83 50 90 57"],
   "line_fill": ["M36 55a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "people",
   "tags": ["playful","emoji","expression"]
  },
  {
   "name": "surprised",
   "back": ["M28 56A42 42 0 1 0 112 56A42 42 0 1 0 28 56Z"],
   "front": ["M15 70A42 42 0 1 0 99 70A42 42 0 1 0 15 70Z"],
   "marks": [{"d":"M48 82a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z","type":"fill"},{"type":"fill","d":"M32 59A6 6 0 1 0 44 59A6 6 0 1 0 32 59ZM70 59A6 6 0 1 0 82 59A6 6 0 1 0 70 59Z"}],
   "line": ["M16 63a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M55 81a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z"],
   "line_fill": ["M37 55a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M81 55a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "people",
   "tags": ["wow","emoji","shock"]
  },
  {
   "name": "angry",
   "back": ["M28 56A42 42 0 1 0 112 56A42 42 0 1 0 28 56Z"],
   "front": ["M15 70A42 42 0 1 0 99 70A42 42 0 1 0 15 70Z"],
   "marks": [{"d":"M34 55L44 60M80 55L70 60","w":9},{"d":"M42 87Q57 72 72 87","w":9}],
   "line": ["M16 63a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M47 88Q64 72 81 88","M37 47L48 53M91 47L80 53"],
   "category": "people",
   "tags": ["mad","emoji","frustrated"]
  },
  {
   "name": "identification",
   "back": ["M34 30H94A19 19 0 0 1 113 49V80A19 19 0 0 1 94 99H34A19 19 0 0 1 15 80V49A19 19 0 0 1 34 30Z"],
   "front": ["M35 39H58A15 15 0 0 1 73 54V77A15 15 0 0 1 58 92H35A15 15 0 0 1 20 77V54A15 15 0 0 1 35 39Z"],
   "marks": [{"d":"M39 57a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z","type":"fill"},{"d":"M33 78Q46 65 59 78","w":10}],
   "line": ["M32 30H96Q112 30 112 46V82Q112 98 96 98H32Q16 98 16 82V46Q16 30 32 30Z","M33 55a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z","M28 82Q42 65 56 82M72 53H95M72 70H95"],
   "category": "people",
   "tags": ["id","badge","profile","contact"]
  },
  {
   "name": "crown",
   "back": ["M20 34Q19 27 26 31L46 48L61 24Q64 19 67 24L82 48L102 31Q109 27 108 34L99 85H29Z"],
   "front": ["M41 66H87A15 15 0 0 1 102 81V88A15 15 0 0 1 87 103H41A15 15 0 0 1 26 88V81A15 15 0 0 1 41 66Z"],
   "marks": [{"d":"M48 85H80","w":10}],
   "line": ["M19 33L45 51L64 22L83 51L109 33L98 98H30Z","M30 76H98"],
   "category": "people",
   "tags": ["king","queen","premium"]
  },
  {
   "name": "trophy",
   "back": ["M31 30H97Q112 30 112 45Q112 61 96 69L72 78V87H77Q91 87 91 98Q91 109 79 109H49Q37 109 37 98Q37 87 51 87H56V78L32 69Q16 61 16 45Q16 30 31 30Z"],
   "front": ["M40 18H88Q99 18 99 29V49A35 35 0 0 1 29 49V29Q29 18 40 18Z"],
   "marks": [{"d":"M55 45H73","w":9}],
   "line": ["M31 22H97V49A33 33 0 0 1 31 49Z","M31 34H17V48Q17 62 36 65M97 34H111V48Q111 62 92 65M64 83V105M43 105H85"],
   "category": "people",
   "tags": ["winner","award","competition"]
  },
  {
   "name": "medal",
   "back": ["M31 17H46Q50 17 53 21L64 38L75 21Q78 17 82 17H97Q104 17 100 25L76 65Q73 71 64 71Q55 71 52 65L28 25Q24 17 31 17Z"],
   "front": ["M30 77A34 34 0 1 0 98 77A34 34 0 1 0 30 77Z"],
   "marks": [{"d":"M55 72L64 66V89M56 89H73","w":8}],
   "line": ["M28 18H51L67 44M76 18H100L82 48","M32 77a32 32 0 1 0 64 0a32 32 0 1 0 -64 0Z"],
   "category": "people",
   "tags": ["achievement","winner","award"]
  },
  {
   "name": "star",
   "back": ["M61 20Q64 14 67 20L79 45L107 49Q114 50 109 56L88 76L93 104Q94 111 87 108L64 95L41 108Q34 111 35 104L40 76L19 56Q14 50 21 49L49 45Z"],
   "front": ["M35 54L53 57L60 43Q64 36 68 43L75 57L93 54Q101 54 96 60L82 73L85 92Q86 100 78 96L64 88L50 96Q42 100 43 92L46 73L32 60Q27 54 35 54Z"],
   "marks": [],
   "line": ["M61 20Q64 14 67 20L79 45L107 49Q114 50 109 56L88 76L93 104Q94 111 87 108L64 95L41 108Q34 111 35 104L40 76L19 56Q14 50 21 49L49 45Z"],
   "category": "people",
   "tags": ["favorite","rating","save"]
  },
  {
   "name": "sparkles",
   "back": ["M65 23Q68 17 71 23L79 46L102 54Q108 57 102 60L79 68L71 91Q68 97 65 91L57 68L34 60Q28 57 34 54L57 46Z"],
   "front": ["M45 53Q48 47 51 53L57 70L74 76Q80 79 74 82L57 88L51 106Q48 112 45 106L39 88L22 82Q16 79 22 76L39 70Z","M92 91A9 9 0 1 0 110 91A9 9 0 1 0 92 91Z"],
   "marks": [],
   "line": ["M68 18L78 43L104 53L78 63L68 88L58 63L32 53L58 43Z","M40 66L46 81L61 87L46 93L40 108L34 93L19 87L34 81ZM103 80V96"],
   "category": "people",
   "tags": ["magic","shine","featured"]
  },
  {
   "name": "thumbs-up",
   "back": ["M42 53L56 38L62 20Q65 13 73 17Q81 20 80 31L78 45H98Q112 45 112 59L104 94Q101 107 89 107H43Z"],
   "front": ["M31 50H48A15 15 0 0 1 63 65V93A15 15 0 0 1 48 108H31A15 15 0 0 1 16 93V65A15 15 0 0 1 31 50Z"],
   "marks": [{"d":"M38 72V87","w":9}],
   "line": ["M42 53L56 38L62 20Q65 13 73 17Q81 20 80 31L78 45H98Q112 45 112 59L104 94Q101 107 89 107H43Z","M28 52H35Q46 52 46 63V94Q46 105 35 105H28Q17 105 17 94V63Q17 52 28 52Z"],
   "category": "people",
   "tags": ["like","approve","positive"]
  },
  {
   "name": "thumbs-down",
   "back": ["M42 75L56 90L62 108Q65 115 73 111Q81 108 80 97L78 83H98Q112 83 112 69L104 34Q101 21 89 21H43Z"],
   "front": ["M31 20H48A15 15 0 0 1 63 35V63A15 15 0 0 1 48 78H31A15 15 0 0 1 16 63V35A15 15 0 0 1 31 20Z"],
   "marks": [{"d":"M38 41V56","w":9}],
   "line": ["M42 75L56 90L62 108Q65 115 73 111Q81 108 80 97L78 83H98Q112 83 112 69L104 34Q101 21 89 21H43Z","M28 23H35Q46 23 46 34V65Q46 76 35 76H28Q17 76 17 65V34Q17 23 28 23Z"],
   "category": "people",
   "tags": ["dislike","negative","vote"]
  },
  {
   "name": "bookmark",
   "back": ["M32 17H96Q108 17 108 31V102Q108 112 99 107L64 89L29 107Q20 112 20 102V31Q20 17 32 17Z"],
   "front": ["M46 27H82A16 16 0 0 1 98 43V60A16 16 0 0 1 82 76H46A16 16 0 0 1 30 60V43A16 16 0 0 1 46 27Z"],
   "marks": [{"d":"M49 52H79","w":10}],
   "line": ["M33 18H95Q106 18 106 33V108L64 86L22 108V33Q22 18 33 18Z"],
   "category": "people",
   "tags": ["save","read","favorite"]
  },
  {
   "name": "gift",
   "back": ["M33 48C7 36 25 9 43 19Q56 25 64 39Q72 25 85 19C103 9 121 36 95 48H100Q108 48 108 58V96Q108 112 92 112H36Q20 112 20 96V58Q20 48 28 48Z"],
   "front": ["M29 43H99A14 14 0 0 1 113 57V63A14 14 0 0 1 99 77H29A14 14 0 0 1 15 63V57A14 14 0 0 1 29 43Z"],
   "marks": [{"d":"M64 52V67","w":8}],
   "line": ["M26 43H102Q112 43 112 53V60Q112 70 102 70H26Q16 70 16 60V53Q16 43 26 43Z","M23 70V94Q23 108 36 108H92Q105 108 105 94V70M64 43V108M64 43C32 43 26 36 28 26Q32 13 46 21Q55 28 64 43C96 43 102 36 100 26Q96 13 82 21Q73 28 64 43Z"],
   "category": "people",
   "tags": ["birthday","reward","present"]
  },
  {
   "name": "diamond",
   "back": ["M32 19H96Q104 19 109 26L113 42Q116 50 110 57L72 103Q64 112 56 103L18 57Q12 50 15 42L19 26Q24 19 32 19Z"],
   "front": ["M27 45H101Q110 45 105 54L71 97Q64 106 57 97L23 54Q18 45 27 45Z"],
   "marks": [{"d":"M46 61L64 83L82 61","w":10}],
   "line": ["M32 25H96L111 51L64 108L17 51Z","M17 51H111M47 25L39 51L64 108L89 51L81 25"],
   "category": "people",
   "tags": ["gem","jewel","premium"]
  },
  {
   "name": "activity",
   "back": ["M36 20H92A21 21 0 0 1 113 41V87A21 21 0 0 1 92 108H36A21 21 0 0 1 15 87V41A21 21 0 0 1 36 20Z"],
   "front": ["M36 43H92A17 17 0 0 1 109 60V87A17 17 0 0 1 92 104H36A17 17 0 0 1 19 87V60A17 17 0 0 1 36 43Z"],
   "marks": [{"d":"M32 68H43L51 53L64 85L76 59L83 68H96","w":10}],
   "line": ["M17 66H37L48 45L63 86L77 53L85 66H111"],
   "category": "people",
   "tags": ["pulse","health","heartbeat"]
  },
  {
   "name": "file",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105"],
   "category": "files",
   "tags": ["page","document","paper"]
  },
  {
   "name": "file-text",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M35 65H77M35 80H77M35 95H64","w":10}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M42 66H84M42 81H84M42 96H71"],
   "category": "files",
   "tags": ["page","text","word"]
  },
  {
   "name": "file-add",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M37 78H77M57 59V97","w":10}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M44 79H84M64 60V98"],
   "category": "files",
   "tags": ["new","page","create"]
  },
  {
   "name": "file-remove",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M37 78H77","w":10}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M44 79H84"],
   "category": "files",
   "tags": ["delete","page","subtract"]
  },
  {
   "name": "file-check",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M38 79L51 91L76 67","w":10}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M45 80L58 92L83 68"],
   "category": "files",
   "tags": ["approved","document","done"]
  },
  {
   "name": "file-alert",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M57 64V80M57 94H57","w":10}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M64 65V81M64 95H64.1"],
   "category": "files",
   "tags": ["document","warning","error"]
  },
  {
   "name": "file-search",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M44 63A13 13 0 1 0 64 79A13 13 0 1 0 44 63ZM64 83L76 95","w":8}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M51 64A13 13 0 1 0 71 80A13 13 0 1 0 51 64ZM71 84L83 96"],
   "category": "files",
   "tags": ["find","document","lookup"]
  },
  {
   "name": "file-lock",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M46 77V70A11 11 0 0 1 68 70V77","w":8},{"d":"M45 77H69Q74 77 74 82V91Q74 96 69 96H45Q40 96 40 91V82Q40 77 45 77Z","w":8}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M53 78V71A11 11 0 0 1 75 71V78","M52 78H76Q81 78 81 83V92Q81 97 76 97H52Q47 97 47 92V83Q47 78 52 78Z"],
   "category": "files",
   "tags": ["secured","private","page"]
  },
  {
   "name": "file-code",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M46 67L34 78L46 89M68 67L80 78L68 89M61 64L53 92","w":8}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M53 68L41 79L53 90M75 68L87 79L75 90M68 65L60 93"],
   "category": "files",
   "tags": ["source","script","program"]
  },
  {
   "name": "file-image",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M38 90L49 77L58 85L70 72L80 90Z","w":8},{"type":"fill","d":"M37 68A6 6 0 1 0 49 68A6 6 0 1 0 37 68Z"}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M41 91L53 76L64 86L77 71L87 91Z"],
   "category": "files",
   "tags": ["photo","document","picture"]
  },
  {
   "name": "file-music",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M54 86V70L73 66V82","w":8},{"type":"fill","d":"M43 87A6 6 0 1 0 55 87A6 6 0 1 0 43 87ZM62 83A6 6 0 1 0 74 83A6 6 0 1 0 62 83Z"}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M59 89V70L80 65V86M47 89A6 5 0 1 0 59 89A6 5 0 1 0 47 89ZM68 86A6 5 0 1 0 80 86A6 5 0 1 0 68 86Z"],
   "category": "files",
   "tags": ["audio","document","track"]
  },
  {
   "name": "file-download",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M57 59V87M45 76L57 88L69 76M39 97H75","w":10}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M64 60V88M52 77L64 89L76 77M46 98H82"],
   "category": "files",
   "tags": ["export","save","document"]
  },
  {
   "name": "file-upload",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M57 88V59M45 71L57 59L69 71M39 97H75","w":10}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M64 89V60M52 72L64 60L76 72M46 98H82"],
   "category": "files",
   "tags": ["import","add","document"]
  },
  {
   "name": "file-zip",
   "back": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z"],
   "front": ["M37 49H78A20 20 0 0 1 98 69V92A20 20 0 0 1 78 112H37A20 20 0 0 1 17 92V69A20 20 0 0 1 37 49Z"],
   "marks": [{"d":"M55 65H62M55 75H62M55 85H62M54 95H63","w":7}],
   "line": ["M38 16H71Q77 16 82 21L102 41Q107 46 107 52V94Q107 112 89 112H38Q20 112 20 94V34Q20 16 38 16Z","M72 18V35Q72 49 86 49H105","M60 63H68M60 73H68M60 83H68M60 95H68"],
   "category": "files",
   "tags": ["compressed","archive","document"]
  },
  {
   "name": "folder-add",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M44 80H84M64 61V99","w":10}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M44 78H84M64 59V97"],
   "category": "files",
   "tags": ["new","directory","create"]
  },
  {
   "name": "folder-remove",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M44 80H84","w":10}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M44 78H84"],
   "category": "files",
   "tags": ["delete","directory","subtract"]
  },
  {
   "name": "folder-check",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M46 82L59 95L83 69","w":10}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M46 80L59 93L83 67"],
   "category": "files",
   "tags": ["directory","approved","synced"]
  },
  {
   "name": "folder-heart",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M64 97Q35 78 46 67Q54 59 64 71Q74 59 82 67Q93 78 64 97Z","w":10}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M64 95Q35 76 46 65Q54 57 64 69Q74 57 82 65Q93 76 64 95Z"],
   "category": "files",
   "tags": ["favorite","directory","saved"]
  },
  {
   "name": "folder-search",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M48 66A13 13 0 1 0 67 84A13 13 0 1 0 48 66ZM68 85L82 99","w":8}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M48 64A13 13 0 1 0 67 82A13 13 0 1 0 48 64ZM68 83L82 97"],
   "category": "files",
   "tags": ["find","directory","lookup"]
  },
  {
   "name": "folder-lock",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M53 80V73A11 11 0 0 1 75 73V80M52 80H76Q81 80 81 85V95Q81 100 76 100H52Q47 100 47 95V85Q47 80 52 80Z","w":8}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M53 78V71A11 11 0 0 1 75 71V78M52 78H76Q81 78 81 83V93Q81 98 76 98H52Q47 98 47 93V83Q47 78 52 78Z"],
   "category": "files",
   "tags": ["secure","private","directory"]
  },
  {
   "name": "folder-download",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M64 63V96M49 82L64 96L79 82","w":10}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M64 61V94M49 80L64 94L79 80"],
   "category": "files",
   "tags": ["download","directory","save"]
  },
  {
   "name": "folder-upload",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M64 96V63M49 78L64 63L79 78","w":10}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M64 94V61M49 76L64 61L79 76"],
   "category": "files",
   "tags": ["upload","directory","import"]
  },
  {
   "name": "folder-share",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M47 82L78 69M47 82L78 95","w":8},{"type":"fill","d":"M41 82A6 6 0 1 0 53 82A6 6 0 1 0 41 82ZM72 69A6 6 0 1 0 84 69A6 6 0 1 0 72 69ZM72 95A6 6 0 1 0 84 95A6 6 0 1 0 72 95Z"}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M47 80L78 65M47 80L78 95"],
   "line_fill": ["M42 80a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M73 65a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M73 95a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "files",
   "tags": ["shared","directory","send"]
  },
  {
   "name": "folder-code",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M36 50H92A20 20 0 0 1 112 70V92A20 20 0 0 1 92 112H36A20 20 0 0 1 16 92V70A20 20 0 0 1 36 50Z"],
   "marks": [{"d":"M53 70L42 81L53 92M75 70L86 81L75 92M68 68L60 94","w":8}],
   "line": ["M16 38Q16 20 34 20H49Q56 20 62 26L69 32H94Q112 32 112 50V89Q112 108 93 108H35Q16 108 16 89Z","M17 52H111","M53 68L42 79L53 90M75 68L86 79L75 90M68 66L60 92"],
   "category": "files",
   "tags": ["developer","directory","project"]
  },
  {
   "name": "folder-open",
   "back": ["M16 36C16 25 24 18 35 18H48C54 18 58 20 62 24L68 30H94C105 30 112 37 112 48V90C112 101 105 108 94 108H34C23 108 16 101 16 90Z"],
   "front": ["M39 51H99Q114 51 112 64L108 89Q104 111 85 111H35Q16 111 19 93L24 70Q27 51 39 51Z"],
   "marks": [],
   "line": ["M18 91V38Q18 22 34 22H50L65 34H97Q109 34 109 47","M35 52H105Q114 52 111 65L104 95Q102 108 88 108H30Q18 108 21 96L26 66Q29 52 35 52Z"],
   "category": "files",
   "tags": ["directory","browse","opened"]
  },
  {
   "name": "archive",
   "back": ["M40 20H88A19 19 0 0 1 107 39V85A19 19 0 0 1 88 104H40A19 19 0 0 1 21 85V39A19 19 0 0 1 40 20Z"],
   "front": ["M34 55H94A18 18 0 0 1 112 73V93A18 18 0 0 1 94 111H34A18 18 0 0 1 16 93V73A18 18 0 0 1 34 55Z"],
   "marks": [{"d":"M52 76H76","w":10}],
   "line": ["M28 20H100Q112 20 112 32V40Q112 52 100 52H28Q16 52 16 40V32Q16 20 28 20Z","M24 52V94Q24 109 39 109H89Q104 109 104 94V52M51 69H77"],
   "category": "files",
   "tags": ["box","storage","compressed"]
  },
  {
   "name": "inbox",
   "back": ["M37 23H91A20 20 0 0 1 111 43V86A20 20 0 0 1 91 106H37A20 20 0 0 1 17 86V43A20 20 0 0 1 37 23Z"],
   "front": ["M16 60H43Q51 60 54 69Q57 77 64 77Q71 77 74 69Q77 60 85 60H112V89Q112 109 92 109H36Q16 109 16 89Z"],
   "marks": [],
   "line": ["M17 64L28 37Q31 28 41 28H87Q97 28 100 37L111 64V89Q111 104 96 104H32Q17 104 17 89Z","M17 66H48Q50 81 64 81Q78 81 80 66H111"],
   "category": "files",
   "tags": ["repository","incoming","tray"]
  },
  {
   "name": "clipboard",
   "back": ["M40 25H88A20 20 0 0 1 108 45V94A20 20 0 0 1 88 114H40A20 20 0 0 1 20 94V45A20 20 0 0 1 40 25Z"],
   "front": ["M51 14H77A12 12 0 0 1 89 26V37A12 12 0 0 1 77 49H51A12 12 0 0 1 39 37V26A12 12 0 0 1 51 14Z"],
   "marks": [{"d":"M54 32H74","w":10}],
   "line": ["M39 26H34Q21 26 21 39V98Q21 111 34 111H94Q107 111 107 98V39Q107 26 94 26H89","M50 16H78Q88 16 88 26V35Q88 45 78 45H50Q40 45 40 35V26Q40 16 50 16Z","M41 68H87M41 87H71"],
   "category": "files",
   "tags": ["paste","checklist","notes"]
  },
  {
   "name": "copy",
   "back": ["M69 16H95A16 16 0 0 1 111 32V77A16 16 0 0 1 95 93H69A16 16 0 0 1 53 77V32A16 16 0 0 1 69 16Z"],
   "front": ["M34 41H65A18 18 0 0 1 83 59V94A18 18 0 0 1 65 112H34A18 18 0 0 1 16 94V59A18 18 0 0 1 34 41Z"],
   "marks": [{"d":"M35 76H64","w":10}],
   "line": ["M33 42H66Q82 42 82 58V94Q82 110 66 110H33Q17 110 17 94V58Q17 42 33 42Z","M46 31V29Q46 17 60 17H94Q111 17 111 34V72Q111 88 95 88H93"],
   "category": "files",
   "tags": ["duplicate","clone","pages"]
  },
  {
   "name": "trash",
   "back": ["M28 33H44V24Q44 15 55 15H73Q84 15 84 24V33H100Q112 33 112 45Q112 55 101 55H27Q16 55 16 45Q16 33 28 33Z"],
   "front": ["M25 48H103L98 92Q96 112 78 112H50Q32 112 30 92Z"],
   "marks": [{"d":"M52 69V90M76 69V90","w":9}],
   "line": ["M18 36H110M47 35V30Q47 19 58 19H70Q81 19 81 30V35M26 38L30 94Q31 109 46 109H82Q97 109 98 94L102 38M51 56V88M77 56V88"],
   "category": "files",
   "tags": ["bin","delete","remove"]
  },
  {
   "name": "printer",
   "back": ["M26 38V29Q26 16 38 16H90Q102 16 102 29V38Q113 42 113 56V77Q113 92 97 92H31Q15 92 15 77V56Q15 42 26 38Z"],
   "front": ["M49 61H79A15 15 0 0 1 94 76V98A15 15 0 0 1 79 113H49A15 15 0 0 1 34 98V76A15 15 0 0 1 49 61Z"],
   "marks": [{"d":"M49 82H79M49 96H70","w":8}],
   "line": ["M29 40V19H99V40M33 89H31Q16 89 16 75V56Q16 41 31 41H97Q112 41 112 56V75Q112 89 97 89H95","M46 69H82Q94 69 94 81V99Q94 111 82 111H46Q34 111 34 99V81Q34 69 46 69Z","M48 89H80"],
   "category": "files",
   "tags": ["paper","print","office"]
  },
  {
   "name": "image",
   "back": ["M36 20H92A20 20 0 0 1 112 40V88A20 20 0 0 1 92 108H36A20 20 0 0 1 16 88V40A20 20 0 0 1 36 20Z"],
   "front": ["M17 77L38 57Q45 51 51 58L65 72L82 59Q89 54 95 60L111 76V90Q111 107 94 107H34Q17 107 17 90Z"],
   "marks": [],
   "line": ["M34 21H94Q111 21 111 38V90Q111 107 94 107H34Q17 107 17 90V38Q17 21 34 21Z","M18 83L43 59L65 81L85 67L110 88","M80 44a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z"],
   "category": "files",
   "tags": ["photo","gallery","picture"]
  },
  {
   "name": "camera",
   "back": ["M36 31L42 21Q45 16 53 16H76Q84 16 87 21L93 31H96Q112 31 112 48V89Q112 107 94 107H34Q16 107 16 89V49Q16 31 36 31Z"],
   "front": ["M35 67a29 29 0 1 0 58 0a29 29 0 1 0 -58 0Z"],
   "marks": [{"d":"M52 67a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z","w":10}],
   "line": ["M37 33L46 20H82L91 33H96Q111 33 111 49V90Q111 105 96 105H32Q17 105 17 90V49Q17 33 32 33Z","M44 67a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z"],
   "category": "files",
   "tags": ["photo","capture","lens"]
  },
  {
   "name": "film",
   "back": ["M34 22H94A18 18 0 0 1 112 40V88A18 18 0 0 1 94 106H34A18 18 0 0 1 16 88V40A18 18 0 0 1 34 22Z"],
   "front": ["M43 43H85A12 12 0 0 1 97 55V73A12 12 0 0 1 85 85H43A12 12 0 0 1 31 73V55A12 12 0 0 1 43 43Z"],
   "marks": [{"d":"M59 54L76 64L59 74Z","w":10}],
   "line": ["M30 23H98Q112 23 112 37V91Q112 105 98 105H30Q16 105 16 91V37Q16 23 30 23Z","M40 24V104M88 24V104M17 51H40M17 77H40M88 51H111M88 77H111"],
   "category": "files",
   "tags": ["movie","cinema","video"]
  },
  {
   "name": "save",
   "back": ["M32 16H87Q93 16 97 20L108 31Q112 35 112 42V94Q112 112 94 112H34Q16 112 16 94V34Q16 16 32 16Z"],
   "front": ["M48 58H80A13 13 0 0 1 93 71V99A13 13 0 0 1 80 112H48A13 13 0 0 1 35 99V71A13 13 0 0 1 48 58Z"],
   "marks": [{"d":"M55 80H73","w":10}],
   "line": ["M32 17H86L111 41V94Q111 111 94 111H34Q17 111 17 94V34Q17 17 32 17Z","M40 18V45H86V18","M47 61H81Q92 61 92 72V100Q92 111 81 111H47Q36 111 36 100V72Q36 61 47 61Z"],
   "category": "files",
   "tags": ["floppy","disk","storage"]
  },
  {
   "name": "database",
   "back": ["M18 35Q18 16 64 16Q110 16 110 35V91Q110 111 64 111Q18 111 18 91Z"],
   "front": ["M19 58Q64 82 109 58V84Q109 110 64 110Q19 110 19 84Z"],
   "marks": [{"d":"M42 83Q64 90 86 83","w":8}],
   "line": ["M18 35Q18 18 64 18Q110 18 110 35V92Q110 110 64 110Q18 110 18 92Z","M18 35Q18 53 64 53Q110 53 110 35M18 64Q18 82 64 82Q110 82 110 64"],
   "category": "files",
   "tags": ["storage","data","server"]
  },
  {
   "name": "calendar-add",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M46 82H82M64 64V100","w":10}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M46 81H82M64 63V99"],
   "category": "time",
   "tags": ["new","event","schedule"]
  },
  {
   "name": "calendar-remove",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M46 82H82","w":10}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M46 81H82"],
   "category": "time",
   "tags": ["delete","event","unschedule"]
  },
  {
   "name": "calendar-check",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M45 83L58 95L83 70","w":10}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M45 82L58 94L83 69"],
   "category": "time",
   "tags": ["confirmed","event","booking"]
  },
  {
   "name": "calendar-close",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M51 70L77 96M77 70L51 96","w":10}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M51 69L77 95M77 69L51 95"],
   "category": "time",
   "tags": ["cancel","appointment","event"]
  },
  {
   "name": "calendar-heart",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M64 96Q35 78 46 67Q54 59 64 71Q74 59 82 67Q93 78 64 96Z","w":10}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M64 95Q35 77 46 66Q54 58 64 70Q74 58 82 66Q93 77 64 95Z"],
   "category": "time",
   "tags": ["anniversary","favorite","date"]
  },
  {
   "name": "calendar-clock",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M64 65A17 17 0 1 0 64 99A17 17 0 1 0 64 65ZM64 72V82L72 87","w":8}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M64 64A17 17 0 1 0 64 98A17 17 0 1 0 64 64ZM64 71V81L72 86"],
   "category": "time",
   "tags": ["date","time","schedule"]
  },
  {
   "name": "calendar-week",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M41 74H87M41 93H87M53 69V98M76 69V98","w":8}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M41 73H87M41 92H87M53 68V97M76 68V97"],
   "category": "time",
   "tags": ["weekly","planning","schedule"]
  },
  {
   "name": "calendar-day",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M53 75L64 68V96M54 96H75","w":10}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M53 74L64 67V95M54 95H75"],
   "category": "time",
   "tags": ["daily","plan","date"]
  },
  {
   "name": "calendar-range",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M43 81H85M43 71V91M85 71V91","w":9}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M42 90H86M42 77V90M86 77V90M54 78H73"],
   "category": "time",
   "tags": ["date","period","duration"]
  },
  {
   "name": "calendar-search",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M48 70A13 13 0 1 0 67 88A13 13 0 1 0 48 70ZM68 89L82 101","w":8}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M48 69A13 13 0 1 0 67 87A13 13 0 1 0 48 69ZM68 88L82 100"],
   "category": "time",
   "tags": ["find","date","lookup"]
  },
  {
   "name": "calendar-alert",
   "back": ["M37 24V20A6 6 0 0 1 49 20V24H79V20A6 6 0 0 1 91 20V24C103 25 110 33 110 46V78C110 92 102 100 88 100H40C26 100 18 92 18 78V46C18 33 25 25 37 24Z"],
   "front": ["M38 54H90A20 20 0 0 1 110 74V94A20 20 0 0 1 90 114H38A20 20 0 0 1 18 94V74A20 20 0 0 1 38 54Z"],
   "marks": [{"d":"M64 66V83M64 97H64","w":10}],
   "line": ["M35 28H93Q111 28 111 46V94Q111 112 93 112H35Q17 112 17 94V46Q17 28 35 28Z","M43 18V39M85 18V39M18 51H110","M64 65V82M64 96H64.1"],
   "category": "time",
   "tags": ["reminder","due","date"]
  },
  {
   "name": "clock",
   "back": ["M31 55A41 41 0 1 0 113 55A41 41 0 1 0 31 55Z"],
   "front": ["M16 71A41 41 0 1 0 98 71A41 41 0 1 0 16 71Z"],
   "marks": [{"d":"M57 47V72L75 82","w":10}],
   "line": ["M16 64a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M64 40V65L82 75"],
   "category": "time",
   "tags": ["time","analog","hours"]
  },
  {
   "name": "clock-check",
   "back": ["M31 55A41 41 0 1 0 113 55A41 41 0 1 0 31 55Z"],
   "front": ["M16 71A41 41 0 1 0 98 71A41 41 0 1 0 16 71Z"],
   "marks": [{"d":"M39 72L52 85L76 60","w":10}],
   "line": ["M16 64a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M46 65L59 78L83 53"],
   "category": "time",
   "tags": ["done","schedule","completed"]
  },
  {
   "name": "clock-add",
   "back": ["M31 55A41 41 0 1 0 113 55A41 41 0 1 0 31 55Z"],
   "front": ["M16 71A41 41 0 1 0 98 71A41 41 0 1 0 16 71Z"],
   "marks": [{"d":"M39 71H75M57 53V89","w":10}],
   "line": ["M16 64a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M46 64H82M64 46V82"],
   "category": "time",
   "tags": ["new","reminder","schedule"]
  },
  {
   "name": "clock-alert",
   "back": ["M31 55A41 41 0 1 0 113 55A41 41 0 1 0 31 55Z"],
   "front": ["M16 71A41 41 0 1 0 98 71A41 41 0 1 0 16 71Z"],
   "marks": [{"d":"M57 52V73M57 90H57","w":10}],
   "line": ["M16 64a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M64 45V66M64 83H64.1"],
   "category": "time",
   "tags": ["overdue","deadline","warning"]
  },
  {
   "name": "clock-snooze",
   "back": ["M31 55A41 41 0 1 0 113 55A41 41 0 1 0 31 55Z"],
   "front": ["M16 71A41 41 0 1 0 98 71A41 41 0 1 0 16 71Z"],
   "marks": [{"d":"M42 59H72L42 85H72","w":10}],
   "line": ["M16 64a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z","M49 52H79L49 78H79"],
   "category": "time",
   "tags": ["sleep","postpone","alarm"]
  },
  {
   "name": "history",
   "back": ["M30 29C45 16 68 13 87 22C100 28 109 39 112 52Q114 61 106 63Q99 65 97 57C93 45 86 38 76 34C63 29 49 31 39 40L46 45Q51 50 44 53L22 64Q14 67 14 59V34Q14 26 22 29L30 34Z"],
   "front": ["M27 71A41 41 0 1 0 109 71A41 41 0 1 0 27 71Z"],
   "marks": [{"d":"M68 49V71L84 81","w":10}],
   "line": ["M19 65A45 45 0 1 1 29 92M17 44V65H38","M64 40V64L81 76"],
   "category": "time",
   "tags": ["recent","undo","time"]
  },
  {
   "name": "alarm-clock",
   "back": ["M18 38Q11 27 22 19L29 15Q39 9 45 20L48 25Z","M80 25L83 20Q89 9 99 15L106 19Q117 27 110 38Z","M36 87H38A8 8 0 0 1 46 95V106A8 8 0 0 1 38 114H36A8 8 0 0 1 28 106V95A8 8 0 0 1 36 87Z","M90 87H92A8 8 0 0 1 100 95V106A8 8 0 0 1 92 114H90A8 8 0 0 1 82 106V95A8 8 0 0 1 90 87Z"],
   "front": ["M21 67a43 43 0 1 0 86 0a43 43 0 1 0 -86 0Z"],
   "marks": [{"d":"M64 44V68L78 76","w":10}],
   "line": ["M23 67a41 41 0 1 0 82 0a41 41 0 1 0 -82 0Z","M18 33L36 18M92 18L110 33M31 100L24 111M97 100L104 111M64 46V67L79 76"],
   "category": "time",
   "tags": ["wake","reminder","time"]
  },
  {
   "name": "stopwatch",
   "back": ["M51 15H77Q85 15 85 23Q85 31 77 31H73V47H55V31H51Q43 31 43 23Q43 15 51 15Z","M95 31H102A8 8 0 0 1 110 39V41A8 8 0 0 1 102 49H95A8 8 0 0 1 87 41V39A8 8 0 0 1 95 31Z"],
   "front": ["M21 70A43 43 0 1 0 107 70A43 43 0 1 0 21 70Z"],
   "marks": [{"d":"M64 46V70L78 82","w":10}],
   "line": ["M24 72a40 40 0 1 0 80 0a40 40 0 1 0 -80 0Z","M50 18H78M64 18V32M94 40L102 32M64 48V72L78 84"],
   "category": "time",
   "tags": ["timer","lap","sports"]
  },
  {
   "name": "hourglass",
   "back": ["M28 25Q28 16 37 16H91Q100 16 100 25V37Q100 49 91 57L81 65L91 73Q100 81 100 93V103Q100 112 91 112H37Q28 112 28 103V93Q28 81 37 73L47 65L37 57Q28 49 28 37Z"],
   "front": ["M37 88L58 72Q64 67 70 72L91 88Q98 94 94 105H34Q30 94 37 88Z"],
   "marks": [],
   "line": ["M24 19H104M24 109H104M34 20V40Q34 50 54 63Q56 65 54 67Q34 80 34 92V108M94 20V40Q94 50 74 63Q72 65 74 67Q94 80 94 92V108"],
   "category": "time",
   "tags": ["timer","wait","sand"]
  },
  {
   "name": "sunrise",
   "back": ["M29 67A35 35 0 1 0 99 67A35 35 0 1 0 29 67Z","M58 18Q64 12 70 18L76 25Q80 30 73 30H55Q48 30 52 25Z"],
   "front": ["M32 68H96A16 16 0 0 1 112 84V92A16 16 0 0 1 96 108H32A16 16 0 0 1 16 92V84A16 16 0 0 1 32 68Z"],
   "marks": [{"d":"M40 85H88","w":9}],
   "line": ["M18 83H110M27 102H101M39 81V72A25 25 0 0 1 89 72V81M64 20V35M27 36L36 45M101 36L92 45"],
   "category": "time",
   "tags": ["morning","dawn","weather"]
  },
  {
   "name": "sunset",
   "back": ["M29 69A35 35 0 1 0 99 69A35 35 0 1 0 29 69Z","M55 15H73Q80 15 76 21L70 28Q64 34 58 28L52 21Q48 15 55 15Z"],
   "front": ["M32 72H96A16 16 0 0 1 112 88V94A16 16 0 0 1 96 110H32A16 16 0 0 1 16 94V88A16 16 0 0 1 32 72Z"],
   "marks": [{"d":"M40 88H88","w":9}],
   "line": ["M18 87H110M27 106H101M40 86A24 24 0 1 1 88 86M64 18V45M51 32L64 45L77 32"],
   "category": "time",
   "tags": ["evening","dusk","weather"]
  },
  {
   "name": "moon",
   "back": ["M74 18C44 12 17 35 17 64C17 92 38 113 66 113C86 113 103 101 110 85C83 89 60 68 60 43C60 33 65 24 74 18Z"],
   "front": ["M23 63C33 84 61 99 92 86Q106 80 102 93C94 107 79 113 65 113C44 113 26 100 20 81Q15 68 23 63Z"],
   "marks": [],
   "line": ["M71 18C42 14 18 36 18 64C18 92 40 111 66 111C86 111 101 99 110 84C84 87 60 67 60 43C60 33 64 24 71 18Z"],
   "category": "time",
   "tags": ["night","sleep","dark"]
  },
  {
   "name": "sun",
   "back": ["M64 13H64A7 7 0 0 1 71 20V31A7 7 0 0 1 64 38H64A7 7 0 0 1 57 31V20A7 7 0 0 1 64 13Z","M64 90H64A7 7 0 0 1 71 97V108A7 7 0 0 1 64 115H64A7 7 0 0 1 57 108V97A7 7 0 0 1 64 90Z","M20 57H31A7 7 0 0 1 38 64V64A7 7 0 0 1 31 71H20A7 7 0 0 1 13 64V64A7 7 0 0 1 20 57Z","M97 57H108A7 7 0 0 1 115 64V64A7 7 0 0 1 108 71H97A7 7 0 0 1 90 64V64A7 7 0 0 1 97 57Z","M25 33Q19 27 25 22Q30 17 35 23L48 36L38 46Z","M93 23Q98 17 104 23Q109 28 103 34L90 47L80 37Z","M25 95L38 82L48 92L35 105Q30 111 25 106Q19 100 25 95Z","M93 105L80 92L90 82L103 95Q109 101 103 106Q98 111 93 105Z"],
   "front": ["M30 64A34 34 0 1 0 98 64A34 34 0 1 0 30 64Z"],
   "marks": [],
   "line": ["M39 64a25 25 0 1 0 50 0a25 25 0 1 0 -50 0Z","M64 17V26M64 102V111M17 64H26M102 64H111M30 30L36 36M92 92L98 98M30 98L36 92M92 36L98 30"],
   "category": "time",
   "tags": ["daylight","bright","daytime"]
  },
  {
   "name": "dollar",
   "back": ["M33 55A40 40 0 1 0 113 55A40 40 0 1 0 33 55Z"],
   "front": ["M15 72A40 40 0 1 0 95 72A40 40 0 1 0 15 72Z"],
   "marks": [{"d":"M55 46V98M72 58Q67 52 55 52Q40 52 40 63Q40 70 55 73Q71 76 71 85Q71 94 56 94Q45 94 38 89","w":8}],
   "line": ["M17 64a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z","M64 38V90M81 50Q76 44 64 44Q49 44 49 55Q49 62 64 65Q80 68 80 77Q80 86 65 86Q54 86 47 81"],
   "category": "finance",
   "tags": ["usd","currency","money"]
  },
  {
   "name": "rupee",
   "back": ["M33 55A40 40 0 1 0 113 55A40 40 0 1 0 33 55Z"],
   "front": ["M15 72A40 40 0 1 0 95 72A40 40 0 1 0 15 72Z"],
   "marks": [{"d":"M37 55H72M37 67H72M44 55Q63 55 63 67Q63 79 42 79L67 95","w":9}],
   "line": ["M17 64a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z","M46 47H81M46 59H81M53 47Q72 47 72 59Q72 71 51 71L76 87"],
   "category": "finance",
   "tags": ["inr","currency","money"]
  },
  {
   "name": "euro",
   "back": ["M33 55A40 40 0 1 0 113 55A40 40 0 1 0 33 55Z"],
   "front": ["M15 72A40 40 0 1 0 95 72A40 40 0 1 0 15 72Z"],
   "marks": [{"d":"M72 55Q47 43 43 71Q43 100 72 90M35 67H61M35 78H59","w":9}],
   "line": ["M17 64a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z","M81 47Q56 35 52 63Q52 92 81 82M44 59H70M44 70H68"],
   "category": "finance",
   "tags": ["eur","currency","money"]
  },
  {
   "name": "pound",
   "back": ["M33 55A40 40 0 1 0 113 55A40 40 0 1 0 33 55Z"],
   "front": ["M15 72A40 40 0 1 0 95 72A40 40 0 1 0 15 72Z"],
   "marks": [{"d":"M71 56Q65 49 57 51Q44 53 46 65L51 79Q52 85 41 93H72M37 73H63","w":8}],
   "line": ["M17 64a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z","M80 48Q74 41 66 43Q53 45 55 57L60 71Q61 77 50 85H81M46 65H72"],
   "category": "finance",
   "tags": ["gbp","sterling","currency"]
  },
  {
   "name": "yen",
   "back": ["M33 55A40 40 0 1 0 113 55A40 40 0 1 0 33 55Z"],
   "front": ["M15 72A40 40 0 1 0 95 72A40 40 0 1 0 15 72Z"],
   "marks": [{"d":"M37 53L55 72L73 53M55 72V94M38 72H72M38 83H72","w":9}],
   "line": ["M17 64a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z","M46 45L64 64L82 45M64 64V86M47 64H81M47 75H81"],
   "category": "finance",
   "tags": ["jpy","japan","currency"]
  },
  {
   "name": "bitcoin",
   "back": ["M33 55A40 40 0 1 0 113 55A40 40 0 1 0 33 55Z"],
   "front": ["M15 72A40 40 0 1 0 95 72A40 40 0 1 0 15 72Z"],
   "marks": [{"d":"M41 56H58Q71 56 71 65Q71 72 58 72H43M43 72H61Q74 72 74 81Q74 90 59 90H41M47 56V90M53 48V56M62 48V56M53 90V97M62 90V97","w":8}],
   "line": ["M17 64a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z","M50 48H67Q80 48 80 57Q80 64 67 64H52M52 64H70Q83 64 83 73Q83 82 68 82H50M56 48V82M62 40V48M71 40V48M62 82V89M71 82V89"],
   "category": "finance",
   "tags": ["btc","crypto","currency"]
  },
  {
   "name": "credit-card",
   "back": ["M40 20H88A20 20 0 0 1 108 40V72A20 20 0 0 1 88 92H40A20 20 0 0 1 20 72V40A20 20 0 0 1 40 20Z"],
   "front": ["M36 48H92A20 20 0 0 1 112 68V88A20 20 0 0 1 92 108H36A20 20 0 0 1 16 88V68A20 20 0 0 1 36 48Z"],
   "marks": [{"d":"M35 73H58M35 85H49","w":9}],
   "line": ["M34 25H94Q113 25 113 44V85Q113 104 94 104H34Q15 104 15 85V44Q15 25 34 25Z","M17 53H111","M35 73H58M35 85H49"],
   "category": "finance",
   "tags": ["debit","payment","banking"]
  },
  {
   "name": "card-check",
   "back": ["M40 20H88A20 20 0 0 1 108 40V72A20 20 0 0 1 88 92H40A20 20 0 0 1 20 72V40A20 20 0 0 1 40 20Z"],
   "front": ["M36 48H92A20 20 0 0 1 112 68V88A20 20 0 0 1 92 108H36A20 20 0 0 1 16 88V68A20 20 0 0 1 36 48Z"],
   "marks": [{"d":"M47 78L58 89L82 67","w":9}],
   "line": ["M34 25H94Q113 25 113 44V85Q113 104 94 104H34Q15 104 15 85V44Q15 25 34 25Z","M17 53H111","M47 78L58 89L82 67"],
   "category": "finance",
   "tags": ["payment","approved","verified"]
  },
  {
   "name": "card-lock",
   "back": ["M40 20H88A20 20 0 0 1 108 40V72A20 20 0 0 1 88 92H40A20 20 0 0 1 20 72V40A20 20 0 0 1 40 20Z"],
   "front": ["M36 48H92A20 20 0 0 1 112 68V88A20 20 0 0 1 92 108H36A20 20 0 0 1 16 88V68A20 20 0 0 1 36 48Z"],
   "marks": [{"d":"M53 79V72A11 11 0 0 1 75 72V79M53 78H75Q80 78 80 83V90Q80 95 75 95H53Q48 95 48 90V83Q48 78 53 78Z","w":8}],
   "line": ["M34 25H94Q113 25 113 44V85Q113 104 94 104H34Q15 104 15 85V44Q15 25 34 25Z","M17 53H111","M53 79V72A11 11 0 0 1 75 72V79M53 78H75Q80 78 80 83V90Q80 95 75 95H53Q48 95 48 90V83Q48 78 53 78Z"],
   "category": "finance",
   "tags": ["payment","private","secure"]
  },
  {
   "name": "card-add",
   "back": ["M40 20H88A20 20 0 0 1 108 40V72A20 20 0 0 1 88 92H40A20 20 0 0 1 20 72V40A20 20 0 0 1 40 20Z"],
   "front": ["M36 48H92A20 20 0 0 1 112 68V88A20 20 0 0 1 92 108H36A20 20 0 0 1 16 88V68A20 20 0 0 1 36 48Z"],
   "marks": [{"d":"M46 78H82M64 62V94","w":9}],
   "line": ["M34 25H94Q113 25 113 44V85Q113 104 94 104H34Q15 104 15 85V44Q15 25 34 25Z","M17 53H111","M46 78H82M64 62V94"],
   "category": "finance",
   "tags": ["payment","add","billing"]
  },
  {
   "name": "contactless",
   "back": ["M40 20H88A20 20 0 0 1 108 40V72A20 20 0 0 1 88 92H40A20 20 0 0 1 20 72V40A20 20 0 0 1 40 20Z"],
   "front": ["M36 48H92A20 20 0 0 1 112 68V88A20 20 0 0 1 92 108H36A20 20 0 0 1 16 88V68A20 20 0 0 1 36 48Z"],
   "marks": [{"d":"M53 70Q60 78 53 86M65 67Q75 78 65 89M77 64Q91 78 77 92","w":9}],
   "line": ["M34 25H94Q113 25 113 44V85Q113 104 94 104H34Q15 104 15 85V44Q15 25 34 25Z","M17 53H111","M53 70Q60 78 53 86M65 67Q75 78 65 89M77 64Q91 78 77 92"],
   "category": "finance",
   "tags": ["nfc","tap","payment"]
  },
  {
   "name": "cash",
   "back": ["M34 31H94A19 19 0 0 1 113 50V78A19 19 0 0 1 94 97H34A19 19 0 0 1 15 78V50A19 19 0 0 1 34 31Z"],
   "front": ["M36 67A30 30 0 1 0 96 67A30 30 0 1 0 36 67Z"],
   "marks": [{"type":"fill","d":"M56 67A10 10 0 1 0 76 67A10 10 0 1 0 56 67Z"}],
   "line": ["M31 34H97Q113 34 113 50V78Q113 94 97 94H31Q15 94 15 78V50Q15 34 31 34Z","M46 64a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z","M32 64H36M92 64H96"],
   "category": "finance",
   "tags": ["money","bill","banknote"]
  },
  {
   "name": "cash-stack",
   "back": ["M52 20H98A15 15 0 0 1 113 35V66A15 15 0 0 1 98 81H52A15 15 0 0 1 37 66V35A15 15 0 0 1 52 20Z"],
   "front": ["M32 46H94A17 17 0 0 1 111 63V91A17 17 0 0 1 94 108H32A17 17 0 0 1 15 91V63A17 17 0 0 1 32 46Z"],
   "marks": [{"d":"M55 77H73","w":10}],
   "line": ["M32 48H96Q111 48 111 63V91Q111 106 96 106H32Q17 106 17 91V63Q17 48 32 48Z","M37 35Q37 22 50 22H96Q110 22 110 36","M49 77a15 15 0 1 0 30 0a15 15 0 1 0 -30 0Z","M34 77H37M91 77H94"],
   "category": "finance",
   "tags": ["banknotes","money","bills"]
  },
  {
   "name": "coins",
   "back": ["M21 43Q21 18 64 18Q107 18 107 43V82Q107 108 64 108Q21 108 21 82Z"],
   "front": ["M22 66Q64 88 106 66V83Q106 108 64 108Q22 108 22 83Z"],
   "marks": [{"d":"M43 86Q64 95 85 86","w":8}],
   "line": ["M22 41Q22 19 64 19Q106 19 106 41V86Q106 109 64 109Q22 109 22 86Z","M22 41Q22 62 64 62Q106 62 106 41M22 65Q22 86 64 86Q106 86 106 65"],
   "category": "finance",
   "tags": ["change","money","stack"]
  },
  {
   "name": "bank",
   "back": ["M20 45L57 18Q64 13 71 18L108 45Q115 52 108 58H103V92Q103 105 90 105H38Q25 105 25 92V58H20Q13 52 20 45Z"],
   "front": ["M31 71H97A15 15 0 0 1 112 86V93A15 15 0 0 1 97 108H31A15 15 0 0 1 16 93V86A15 15 0 0 1 31 71Z"],
   "marks": [{"d":"M40 86H47M60 86H68M81 86H88","w":8}],
   "line": ["M17 49L64 18L111 49Z","M26 108H102M18 93H110M34 50V93M64 50V93M94 50V93"],
   "category": "finance",
   "tags": ["institution","savings","treasury"]
  },
  {
   "name": "piggy-bank",
   "back": ["M29 51Q40 37 66 37H81L93 23Q99 17 103 25V46Q113 53 113 68V80Q113 93 101 95L98 104Q96 112 87 112H82Q75 112 73 102H53Q49 112 42 112H37Q29 112 27 103L23 92Q15 87 15 76V67Q15 58 29 51Z"],
   "front": ["M31 57H102Q113 57 113 70V79Q113 91 101 95L98 103Q96 112 88 112H83Q76 112 73 101H53Q49 112 41 112H36Q28 112 26 102L23 91Q15 86 15 75Q15 57 31 57Z"],
   "marks": [{"type":"fill","d":"M82 72A6 6 0 1 0 94 72A6 6 0 1 0 82 72Z"}],
   "line": ["M28 52Q42 38 66 38H81L99 23V48Q111 53 111 67V80Q111 91 101 93L97 107H81L75 100H51L45 107H32L27 93Q17 87 17 73Q17 61 28 52Z","M53 55H74"],
   "line_fill": ["M86 66a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "finance",
   "tags": ["savings","money","budget"]
  },
  {
   "name": "receipt",
   "back": ["M37 16H91Q105 16 105 31V104Q105 113 98 109L86 103L74 110Q69 113 64 110L52 103L40 110Q35 113 30 110L26 108Q23 106 23 101V31Q23 16 37 16Z"],
   "front": ["M43 43H85A14 14 0 0 1 99 57V86A14 14 0 0 1 85 100H43A14 14 0 0 1 29 86V57A14 14 0 0 1 43 43Z"],
   "marks": [{"d":"M45 62H83M45 80H69","w":10}],
   "line": ["M37 16H91Q105 16 105 31V104Q105 113 98 109L86 103L74 110Q69 113 64 110L52 103L40 110Q35 113 30 110L26 108Q23 106 23 101V31Q23 16 37 16Z","M43 40H85M43 61H85M43 82H68"],
   "category": "finance",
   "tags": ["invoice","bill","purchase"]
  },
  {
   "name": "calculator",
   "back": ["M44 14H84A20 20 0 0 1 104 34V94A20 20 0 0 1 84 114H44A20 20 0 0 1 24 94V34A20 20 0 0 1 44 14Z"],
   "front": ["M43 51H85A15 15 0 0 1 100 66V94A15 15 0 0 1 85 109H43A15 15 0 0 1 28 94V66A15 15 0 0 1 43 51Z"],
   "marks": [{"d":"M40 67a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","type":"fill"},{"d":"M59 67a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","type":"fill"},{"d":"M78 67a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","type":"fill"},{"d":"M40 88a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","type":"fill"},{"d":"M59 88a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","type":"fill"},{"d":"M78 88a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","type":"fill"}],
   "line": ["M42 16H86Q103 16 103 33V95Q103 112 86 112H42Q25 112 25 95V33Q25 16 42 16Z","M44 36H84"],
   "line_fill": ["M40 60a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M59 60a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M78 60a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M40 84a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M59 84a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","M78 84a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
   "category": "finance",
   "tags": ["math","accounting","total"]
  },
  {
   "name": "chart-bar",
   "back": ["M29 67H34A12 12 0 0 1 46 79V98A12 12 0 0 1 34 110H29A12 12 0 0 1 17 98V79A12 12 0 0 1 29 67Z","M61 45H66A12 12 0 0 1 78 57V98A12 12 0 0 1 66 110H61A12 12 0 0 1 49 98V57A12 12 0 0 1 61 45Z","M93 17H99A12 12 0 0 1 111 29V98A12 12 0 0 1 99 110H93A12 12 0 0 1 81 98V29A12 12 0 0 1 93 17Z"],
   "front": ["M26 87H102A10 10 0 0 1 112 97V101A10 10 0 0 1 102 111H26A10 10 0 0 1 16 101V97A10 10 0 0 1 26 87Z"],
   "marks": [],
   "line": ["M18 109H111","M25 72H36Q41 72 41 77V104Q41 109 36 109H25Q20 109 20 104V77Q20 72 25 72Z","M59 48H70Q75 48 75 53V104Q75 109 70 109H59Q54 109 54 104V53Q54 48 59 48Z","M93 20H104Q109 20 109 25V104Q109 109 104 109H93Q88 109 88 104V25Q88 20 93 20Z"],
   "category": "finance",
   "tags": ["analytics","report","histogram"]
  },
  {
   "name": "chart-line",
   "back": ["M38 20H90A22 22 0 0 1 112 42V86A22 22 0 0 1 90 108H38A22 22 0 0 1 16 86V42A22 22 0 0 1 38 20Z"],
   "front": ["M36 48H92A16 16 0 0 1 108 64V88A16 16 0 0 1 92 104H36A16 16 0 0 1 20 88V64A16 16 0 0 1 36 48Z"],
   "marks": [{"d":"M34 85L53 68L70 78L93 59","w":10}],
   "line": ["M18 20V97Q18 109 30 109H110","M33 83L53 62L72 74L107 36M86 36H107V56"],
   "category": "finance",
   "tags": ["trend","analytics","growth"]
  },
  {
   "name": "pie-chart",
   "back": ["M15 66A47 47 0 1 0 109 66A47 47 0 1 0 15 66Z"],
   "front": ["M66 17Q103 18 112 51Q114 59 105 59H72Q65 59 65 52V24Q65 17 66 17Z"],
   "marks": [],
   "line": ["M60 18A46 46 0 1 0 110 68H60Z","M73 18Q105 24 110 55H73Z"],
   "category": "finance",
   "tags": ["analytics","distribution","graph"]
  },
  {
   "name": "cart",
   "back": ["M20 20H30Q38 20 41 29L57 68H96Q105 68 105 77Q105 86 96 86H51Q43 86 40 78L24 37H20Q13 37 13 28Q13 20 20 20Z","M41 99A11 11 0 1 0 63 99A11 11 0 1 0 41 99Z","M81 99A11 11 0 1 0 103 99A11 11 0 1 0 81 99Z"],
   "front": ["M37 36H102Q115 36 112 48L106 68Q103 81 91 81H52Z"],
   "marks": [{"d":"M58 55H89","w":9}],
   "line": ["M17 23H32L47 84H97M39 37H111L102 69H44","M46 102a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z","M85 102a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z"],
   "category": "finance",
   "tags": ["shopping","basket","ecommerce"]
  },
  {
   "name": "shopping-bag",
   "back": ["M37 59V40A27 27 0 0 1 91 40V59H77V40A13 13 0 0 0 51 40V59Z"],
   "front": ["M37 42H91A20 20 0 0 1 111 62V92A20 20 0 0 1 91 112H37A20 20 0 0 1 17 92V62A20 20 0 0 1 37 42Z"],
   "marks": [{"d":"M47 68Q64 83 81 68","w":10}],
   "line": ["M35 44H93Q110 44 110 61V93Q110 110 93 110H35Q18 110 18 93V61Q18 44 35 44Z","M40 62V40A24 24 0 0 1 88 40V62"],
   "category": "finance",
   "tags": ["retail","checkout","purchase"]
  },
  {
   "name": "tag",
   "back": ["M32 108L20 96Q10 86 20 76L67 25Q73 19 81 19H100Q111 19 111 30V49Q111 58 105 64L55 110Q44 120 32 108Z"],
   "front": ["M26 76L60 43Q65 38 70 43L86 59Q92 65 86 71L52 105Q45 112 38 105L26 93Q18 85 26 76Z"],
   "marks": [{"d":"M42 87L63 66","w":10}],
   "line": ["M21 78L68 29Q75 22 82 22H98Q107 22 107 31V48Q107 55 102 61L52 108Q45 115 38 108L21 91Q14 85 21 78Z","M79 43a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z"],
   "category": "finance",
   "tags": ["price","label","sale"]
  }
 ]
};
