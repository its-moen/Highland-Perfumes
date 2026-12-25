// Edit content here. Prices are placeholders in Ugandan shillings.
const SCENTS={
green:{name:'Rwenzori',family:'Fresh',price:180000,tint:'#1f8a58',line:'Green fig, mountain moss, vetiver.'},
ivory:{name:'Kisoro Mist',family:'Fresh',price:150000,tint:'#a8925f',line:'White tea, iris, clean musk.'},
amber:{name:'Elgon Amber',family:'Warm',price:195000,tint:'#b4662a',line:'Coffee flower, amber, cedar.'},
rose:{name:'Kabale Rose',family:'Floral',price:170000,tint:'#b06a62',line:'Pink pepper, rose, soft woods.'},
citrus:{name:'Moroto',family:'Fresh',price:160000,tint:'#8d9a2c',line:'Lemon peel, neroli, dry grass.'}};
// your WhatsApp number with country code, digits only; the order button appears once set
const STORE={whatsapp:''};
// placeholders: confirm how each scent wears before launch
const WEAR={green:['Daytime, outdoors','Medium'],ivory:['Work and daytime','Soft'],amber:['Evenings','Strong'],rose:['Dinners and dates','Medium'],citrus:['Hot afternoons','Soft']};
const NAV=[['home','Home'],['shop','Shop'],['about','Our story'],['contact','Contact'],['cart','Cart']];
const CHAPTERS=[
{bottle:'rose',x:.18,title:'Grown high, worn close.',text:'Five perfumes named for Uganda’s high places.',link:['#shop','Shop the five']},
{bottle:'green',x:-.2,title:'Green as the slopes.',text:SCENTS.green.line,right:true},
{bottle:'amber',x:.2,title:'Patience comes last.',text:'Each blend rests before it is bottled.'},
{bottle:'ivory',x:-.2,title:'Soft as morning cloud.',text:SCENTS.ivory.line,right:true},
{bottle:'citrus',x:.2,title:'Come and smell it.',text:'Try them, then choose.',link:['#shop','Shop all five']}];
