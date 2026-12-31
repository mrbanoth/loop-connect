export const creators = [
  { id: 1, name: 'Maya Patel', handle: '@mayamakes', category: 'Art & Design', caption: 'Making a little magic out of the everyday.', tile: 0, color: '#ec785d', likes: 128, followers: '2.4k' },
  { id: 2, name: 'Jordan Cole', handle: '@jordanframes', category: 'Photography', caption: 'The best moments happen between the poses.', tile: 1, color: '#a996ed', likes: 246, followers: '5.1k' },
  { id: 3, name: 'Jules Kim', handle: '@julesinmotion', category: 'Lifestyle', caption: 'Collecting small joys, one day at a time.', tile: 2, color: '#ef9e92', likes: 97, followers: '1.8k' },
  { id: 4, name: 'Leo Santos', handle: '@leolistens', category: 'Music', caption: 'A new soundtrack for your afternoon.', tile: 3, color: '#b5df91', likes: 182, followers: '3.2k' },
  { id: 5, name: 'Amira Hassan', handle: '@amiracreates', category: 'Art & Design', caption: 'A space to experiment, create and grow.', tile: 4, color: '#f1ba8b', likes: 156, followers: '4.6k' },
  { id: 6, name: 'Elliot Rose', handle: '@elliotoutside', category: 'Lifestyle', caption: 'Get outside. Get inspired. Start again.', tile: 5, color: '#8094e7', likes: 213, followers: '2.9k' },
]
export const categories = ['All','Art & Design','Photography','Music','Lifestyle']
export const interests = ['Art & Design','Photography','Music','Lifestyle','Travel','Gaming','Food','Tech']
export const features = [
  { label: 'Discover', heading: 'Find your kind of people.', description: 'From niche hobbies to big ideas, discover communities where your curiosity feels right at home.', number: '01', icon: 'sparkles', color: '#d9f7a0' },
  { label: 'Create', heading: 'Share more than a highlight reel.', description: 'Post what you love, show the process, and make room for the beautifully unfiltered moments.', number: '02', icon: 'camera', color: '#ffd3c6' },
  { label: 'Connect', heading: 'Turn a follow into a friendship.', description: 'Start conversations, find collaborators, and build meaningful connections at your own pace.', number: '03', icon: 'message', color: '#e6dcff' }
]
export const nav = [{label:'Home',href:'#home'},{label:'Why Loop',href:'#why-loop'},{label:'Explore',href:'#explore'}]

// All demo content is fictional. Existing IDs stay stable for saved demo interactions.
const extraCreators = [
 {id:7,name:'Arjun Mehta',handle:'@arjunexplores',category:'Travel',caption:'Taking the scenic route, always.',tile:6,color:'#bfafe5',likes:174,followers:'3.8k'},
 {id:8,name:'Nia Brooks',handle:'@niacooks',category:'Food',caption:'Good food, good company, great stories.',tile:7,color:'#f0bb91',likes:209,followers:'6.2k'},
 {id:9,name:'Kenji Tanaka',handle:'@kenjiplays',category:'Gaming',caption:'Small worlds, big adventures.',tile:8,color:'#7289cc',likes:132,followers:'2.6k'},
 {id:10,name:'Sofia Reed',handle:'@sofiamakes',category:'Art & Design',caption:'Finding color in unexpected places.',tile:9,color:'#efb9c8',likes:165,followers:'3.1k'},
 {id:11,name:'Omar Haddad',handle:'@omartechtalk',category:'Tech',caption:'Building things that make life easier.',tile:10,color:'#cbdc80',likes:118,followers:'1.9k'},
 {id:12,name:'Anika Sharma',handle:'@anikainfocus',category:'Photography',caption:'A new perspective on familiar places.',tile:11,color:'#b7b6e8',likes:192,followers:'4.3k'}
]
creators.push(...extraCreators)
const details = [
 ['Mumbai, India','Visual artist working across illustration and everyday design. Here to trade ideas, share experiments and meet kind creative people.','Illustration, Ceramics, Design'],
 ['Brooklyn, USA','Photographer chasing candid frames and interesting light. Sharing field notes and the little stories behind every image.','Street photography, Film, Travel'],
 ['Seoul, South Korea','Curious about slow living, everyday rituals and making ordinary days feel special.','Lifestyle, Journaling, Food'],
 ['São Paulo, Brazil','Music lover and independent producer collecting sounds from around the world.','Music, Vinyl, Production'],
 ['Cairo, Egypt','Multidisciplinary maker, collector of textures and believer in learning out loud.','Art, Crafts, Design'],
 ['Portland, USA','Always looking for a different trail, a new coffee shop or a reason to get outdoors.','Lifestyle, Nature, Travel'],
 ['Bengaluru, India','Weekend traveller documenting unfamiliar streets, scenic routes and amazing local food.','Travel, Culture, Photography'],
 ['London, UK','Home cook sharing approachable recipes and the joy of cooking with friends.','Food, Recipes, Culture'],
 ['Tokyo, Japan','Indie game enthusiast exploring thoughtful worlds, creative setups and cozy games.','Gaming, Indie games, Tech'],
 ['Melbourne, Australia','Designer experimenting with bold colour, tactile materials and playful surfaces.','Art, Design, Illustration'],
 ['Amman, Jordan','Developer and curious tinkerer making small useful tools and sharing what I learn.','Tech, Coding, Gaming'],
 ['Hyderabad, India','Photographer looking for stories in street corners, architecture and everyday portraits.','Photography, Art, Travel']
]
creators.forEach((c,i)=>Object.assign(c,{location:details[i][0],bio:details[i][1],tags:details[i][2].split(', '),following:[421,115,302,289,506,183,274,315,166,294,411,245][i],posts:[42,68,31,55,73,46,58,92,37,43,28,64][i],avatar:'/assets/creator-'+c.tile+'.webp'}))
categories.push('Travel','Gaming','Food','Tech')
nav.splice(3,0,{label:'Feed',href:'#feed'},{label:'Communities',href:'#communities'})

export const communities = [
 {id:'art',name:'The Creative Corner',category:'Art & Design',description:'A little space for big ideas. Share works in progress, inspiration and constructive feedback.',members:2486,cover:0,host:1,topics:['Illustration','Design','Studio tours']},
 {id:'photo',name:'Through the Lens',category:'Photography',description:'See the world differently with photo walks, editing tips and stories in frames.',members:3850,cover:1,host:2,topics:['Street photography','Film','Portraits']},
 {id:'music',name:'Now Playing',category:'Music',description:'Discover records, talk music and share the tracks that define your day.',members:1924,cover:2,host:4,topics:['Vinyl','Playlists','Production']},
 {id:'travel',name:'The Scenic Route',category:'Travel',description:'Explore new corners of the world, one good story at a time.',members:3127,cover:3,host:7,topics:['Road trips','Local culture','Travel tips']},
 {id:'food',name:'The Sunday Table',category:'Food',description:'Gather around delicious recipes, weekend rituals and little food discoveries.',members:1732,cover:4,host:8,topics:['Recipes','Home cooking','Coffee']},
 {id:'tech',name:'Make It Work',category:'Tech',description:'A friendly place to build, share projects and learn about creative technology.',members:1583,cover:5,host:11,topics:['Coding','Creative tech','Projects']},
 {id:'life',name:'Little Joys Club',category:'Lifestyle',description:'An intentional space for daily rituals and small things worth celebrating.',members:2140,cover:4,host:3,topics:['Slow living','Journaling','Wellbeing']},
 {id:'gaming',name:'Cozy Controllers',category:'Gaming',description:'Find new games, trade recommendations and celebrate tiny virtual victories.',members:1269,cover:5,host:9,topics:['Indie games','Gaming setups','Co-op']}
]
const postCopy = [
 ['A small corner of my studio 🌿','Today was all about testing colors and making tiny ceramic pieces. Which color should I try next?',0],
 ['The city takes a breath','Even a familiar street looks different when the light changes. Here is my favorite frame from the morning.',1],
 ['A little Sunday ritual','Good coffee, a slow morning and time to sit with my thoughts. What is your favorite weekend ritual?',4],
 ['On repeat this week','A little vinyl listening session before getting back to the studio. Drop your favorite album below.',2],
 ['Making things slowly','Trying to embrace imperfection. These little shapes are part of a new collection.',0],
 ['The long way home','Took a detour and found a view worth stopping for. Sometimes the route is the whole story.',3],
 ['Postcard from a colourful town','Wandering through bright streets with no particular plan is my kind of holiday.',3],
 ['Breakfast for friends','A spread of fresh bread, fruit and coffee with people who make mornings better.',4],
 ['My cozy little setup','Made a few changes to my desk for longer indie game sessions. Loving the soft light.',5],
 ['Color play','Mixing happy colors and bringing an unfinished idea to life today.',0],
 ['Weekend build log','Working on a tiny tool for organizing creative ideas. Learning a lot from the process.',5],
 ['Chasing the golden hour','The shadows did all the work in this frame. More photos from the walk coming soon.',1],
 ['A creative reset','Cleared the desk, found some old sketches and started drawing again.',0],
 ['A moment between moments','My favorite pictures tend to be the ones nobody planned.',1],
 ['A slower start','I am making room for quiet mornings and small good things this week.',4],
 ['Sound diary','Recording interesting sounds from my everyday surroundings. The world is full of instruments.',2],
 ['Work in progress','Not everything needs to be finished to be worth sharing. Here is a little experiment.',0],
 ['Five minutes outside','A short walk turned into an afternoon of exploring. Here is your reminder to take a break.',3],
 ['Next destination?','Saving beautiful places for my next adventure. Tell me somewhere you love.',3],
 ['Today on the table','Trying a new weekend breakfast recipe with bright fresh ingredients.',4],
 ['A tiny game recommendation','I love games that let you explore at your own pace. What are you playing?',5],
 ['Texture collection','Picking out beautiful little details for a new visual moodboard.',0],
 ['Things I learned building','A few small changes can make a creative workspace feel so much better.',5],
 ['Details in the everyday','A new angle made this ordinary scene feel like a totally different world.',1]
]
export const posts = postCopy.map(([title,body,image],index)=>{
 const creator=creators[index%creators.length]
 const community=communities.find(c=>c.category===creator.category)
 return {id:'p'+(index+1),authorId:creator.id,communityId:community?.id,category:creator.category,title,body,image:'/assets/post-'+image+'.webp',time:index<6?['Just now','25 min ago','1 hour ago','2 hours ago','3 hours ago','4 hours ago'][index]:index<12?'Yesterday':(index-10)+' days ago',likes:creator.likes+index*3,comments:[{id:'c'+index+'a',authorId:creators[(index+3)%12].id,text:['Love this perspective!','Absolutely beautiful.','This made my day!','Such a good idea.','Thanks for sharing the process.','Adding this to my list!'][index%6],time:'1 hour ago'},{id:'c'+index+'b',authorId:creators[(index+6)%12].id,text:['The little details are everything.','So inspiring!','More of this please.','I needed this today.'][index%4],time:'35 min ago'}]}
})
export const demoUser={name:'You',handle:'@loopdemo',initials:'Y'}
