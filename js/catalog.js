export const categories = [
 {id:'image',name:'Photo & Image',icon:'▧',color:'#edf1ff',accent:'#526ee5',description:'Resize, edit and optimize images'},
 {id:'pdf',name:'PDF Studio',icon:'▤',color:'#fff0ef',accent:'#df6259',description:'Organize and work with PDFs'},
 {id:'design',name:'Design Studio',icon:'✧',color:'#f3edff',accent:'#8a62d8',description:'Create graphics and layouts'},
 {id:'documents',name:'Documents',icon:'▱',color:'#fff5e8',accent:'#d68a35',description:'Documents, forms and text tools'},
 {id:'convert',name:'Converters',icon:'⇄',color:'#e8f7f3',accent:'#269b7c',description:'Convert common file formats'},
 {id:'media',name:'Video & Audio',icon:'▷',color:'#ffedf5',accent:'#ce5d91',description:'Browser-based media utilities'},
 {id:'print',name:'Print & DTP',icon:'▣',color:'#eaf3ff',accent:'#4c83c7',description:'Prepare files for printing'},
 {id:'utility',name:'Utilities',icon:'⌘',color:'#eff2f6',accent:'#65748b',description:'Everyday useful generators'},
 {id:'ocr',name:'OCR & Scan',icon:'▥',color:'#eaf7ed',accent:'#489b61',description:'Extract text from documents'},
 {id:'files',name:'File Tools',icon:'▧',color:'#f1efff',accent:'#7668bd',description:'Inspect and organize files'}
];
export const tools = [
 {id:'image-resize',name:'Image Resizer',category:'image',icon:'↗',description:'Change image dimensions with control over quality.',status:'ready',popular:true},
 {id:'image-compress',name:'Image Compressor',category:'image',icon:'◈',description:'Reduce image file size in your browser.',status:'ready',popular:true},
 {id:'image-convert',name:'Image Format Converter',category:'image',icon:'⇄',description:'Convert images between PNG, JPEG and WebP.',status:'ready',popular:true},
 {id:'image-crop',name:'Image Cropper',category:'image',icon:'⌗',description:'Crop an image to a custom aspect ratio.',status:'planned'},
 {id:'pdf-merge',name:'Merge PDF',category:'pdf',icon:'▤',description:'Combine PDF documents into one file.',status:'planned',popular:true},
 {id:'pdf-split',name:'Split PDF',category:'pdf',icon:'⋮',description:'Extract selected pages from a PDF.',status:'planned'},
 {id:'pdf-compress',name:'Compress PDF',category:'pdf',icon:'⇣',description:'Reduce PDF file size while preserving readability.',status:'planned'},
 {id:'pdf-to-image',name:'PDF to Images',category:'pdf',icon:'▧',description:'Render PDF pages as image files.',status:'planned'},
 {id:'qr-generator',name:'QR Code Generator',category:'utility',icon:'▦',description:'Create a QR code from text or a web address.',status:'planned',popular:true},
 {id:'word-counter',name:'Word Counter',category:'documents',icon:'≡',description:'Count words, characters and paragraphs.',status:'ready'},
 {id:'case-converter',name:'Text Case Converter',category:'documents',icon:'Aa',description:'Change text to upper, lower or title case.',status:'ready'},
 {id:'image-dpi',name:'Print Size Calculator',category:'print',icon:'▣',description:'Calculate print dimensions from pixels and DPI.',status:'ready'}
];
