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
  }
 ]
};
