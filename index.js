
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const forts = [
  {
    name: 'Rajgad Fort',
    district: 'Pune',
    difficulty: 'Moderate',
    type: 'Hill Fort',
    season: 'Monsoon & Winter',
    image: 'https://www.durgbhumi.com/images/attraction/04.png',
    description: 'Explore the magnificent former capital of the Maratha Empire, surrounded by the mighty Sahyadris.'
  },
  {
    name: 'Raigad Fort',
    district: 'Raigad',
    difficulty: 'Moderate',
    type: 'Hill Fort',
    season: 'Winter',
    image: 'https://shrisai.in/images/raigad.jpg',
    description: 'Discover the historic capital of Chhatrapati Shivaji Maharaj and its majestic mountain views.'
  },
  {
    name: 'Harishchandragad',
    district: 'Ahilyanagar',
    difficulty: 'Difficult',
    type: 'Mountain Trek',
    season: 'Winter',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000',
    description: 'Experience spectacular mountain scenery and the famous Konkan Kada cliff.'
  },
  {
    name: 'Lohagad Fort',
    district: 'Pune',
    difficulty: 'Easy',
    type: 'Hill Fort',
    season: 'Monsoon',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000',
    description: 'A beautiful monsoon destination with lush green surroundings and historic architecture.'
  },
  {
    name: 'Sinhagad Fort',
    district: 'Pune',
    difficulty: 'Easy',
    type: 'Hill Fort',
    season: 'All Year',
    image: 'https://images.moneycontrol.com/static-mcnews/2025/07/20250714070955_15-maratha-forts-in-unesco-list.jpg',
    description: 'Visit the legendary fort known for its history, scenic views and trekking routes.'
  },
  {
    name: 'Pratapgad Fort',
    district: 'Satara',
    difficulty: 'Moderate',
    type: 'Hill Fort',
    season: 'Winter',
    image: 'https://resize.indiatvnews.com/en/centered/newbucket/1200_675/2024/02/befunky-collage-2024-02-19t163801-1708340886.webp',
    description: 'Explore the historic fort near Mahabaleshwar, surrounded by beautiful mountain landscapes.'
  }
];

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sahyadri Trails | Maharashtra Fort Trekking</title>
<meta name="description" content="Discover Maharashtra forts, trekking destinations, history and adventure in the Sahyadri mountains.">

<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet">

<style>
* { margin:0; padding:0; box-sizing:border-box; }

html { scroll-behavior:smooth; }

body {
  background:#0b100e;
  color:#f5f5ee;
  font-family:'DM Sans',sans-serif;
}

nav {
  height:76px ;
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:0 7%;
  background:rgba(10,16,13,.94);
  position:sticky;
  top:0;
  z-index:100;
  border-bottom:1px solid #26352a;
}

.logo {
  font-family:'Playfair Display',serif;
  font-size:25px;
  font-weight:800;
  color:#e9b65b;
}

.logo span { color:#fff; }

nav ul {
  display:flex;
  list-style:none;
  gap:30px;
}

nav a {
  color:#ddd;
  text-decoration:none;
  font-size:14px;
  transition:.3s;
}

nav a:hover { color:#e9b65b; }

.hero {
  min-height:660px;
  display:flex;
  align-items:center;
  padding:100px 9%;
  background:
    linear-gradient(90deg,rgba(5,12,8,.94),rgba(5,12,8,.55),rgba(5,12,8,.12)),
    url('https://www.durgbhumi.com/images/attraction/04.png') center/cover;
}

.hero-content { max-width:720px; }

.tag {
  display:inline-block;
  color:#e9b65b;
  border:1px solid #a47c3e;
  padding:9px 17px;
  border-radius:30px;
  font-size:12px;
  letter-spacing:2px;
  margin-bottom:25px;
}

.hero h1 {
  font-family:'Playfair Display',serif;
  font-size:clamp(45px,7vw,82px);
  line-height:1.08;
  margin-bottom:25px;
}

.hero h1 span { color:#e9b65b; }

.hero p {
  color:#deded4;
  font-size:17px;
  line-height:1.9;
  max-width:570px;
}

.hero-buttons {
  display:flex;
  gap:15px;
  margin-top:35px;
  flex-wrap:wrap;
}

.btn {
  padding:15px 26px;
  border-radius:5px;
  text-decoration:none;
  font-weight:700;
  transition:.3s;
}

.btn-primary {
  background:#d9a74f;
  color:#151711;
}

.btn-outline {
  border:1px solid #ddd;
  color:#fff;
}

.btn:hover { transform:translateY(-4px); }

.stats {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  background:#151e18;
  padding:35px 9%;
  text-align:center;
  gap:20px;
}

.stat h2 {
  color:#e9b65b;
  font-size:32px;
}

.stat p {
  color:#aab2a8;
  font-size:13px;
  margin-top:7px;
}

section { padding:85px 8%; }

.section-label {
  color:#d9a74f;
  letter-spacing:3px;
  font-size:12px;
  font-weight:700;
  margin-bottom:15px;
}

.section-title {
  font-family:'Playfair Display',serif;
  font-size:clamp(30px,4vw,46px);
  margin-bottom:15px;
}

.section-desc {
  color:#aab2a8;
  line-height:1.8;
  max-width:650px;
}

.explore-header {
  display:flex;
  justify-content:space-between;
  align-items:end;
  gap:20px;
  flex-wrap:wrap;
  margin-bottom:35px;
}

.search {
  background:#17221a;
  border:1px solid #354638;
  border-radius:5px;
  padding:14px 18px;
  color:white;
  width:260px;
  outline:none;
}

.filters {
  display:flex;
  gap:10px;
  margin-bottom:30px;
  flex-wrap:wrap;
}

.filter {
  border:1px solid #455346;
  background:transparent;
  color:#ccc;
  padding:10px 18px;
  border-radius:30px;
  cursor:pointer;
}

.filter.active, .filter:hover {
  background:#d9a74f;
  color:#151711;
  border-color:#d9a74f;
}

.fort-grid {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:25px;
}

.fort-card {
  background:#151e18;
  border:1px solid #29382c;
  border-radius:10px;
  overflow:hidden;
  transition:.35s;
}

.fort-card:hover {
  transform:translateY(-8px);
  border-color:#d9a74f;
}

.fort-card img {
  width:100%;
  height:235px;
  object-fit:cover;
  transition:.5s;
}

.fort-card:hover img { transform:scale(1.04); }

.image-wrap { overflow:hidden; }

.card-content { padding:23px; }

.difficulty {
  display:inline-block;
  background:#28382a;
  color:#e9b65b;
  padding:6px 12px;
  border-radius:20px;
  font-size:11px;
  margin-bottom:15px;
}

.card-content h3 {
  font-family:'Playfair Display',serif;
  font-size:24px;
  margin-bottom:9px;
}

.card-content p {
  color:#aab2a8;
  line-height:1.7;
  font-size:14px;
  min-height:70px;
}

.details {
  border-top:1px solid #354438;
  margin-top:20px;
  padding-top:17px;
  display:flex;
  justify-content:space-between;
  color:#c6c9bd;
  font-size:12px;
}

.history {
  background:#141e17;
}

.history-content {
  display:grid;
  grid-template-columns:1fr 1fr;
  align-items:center;
  gap:55px;
}

.history img {
  width:100%;
  border-radius:10px;
}

.history p {
  color:#aab2a8;
  line-height:1.9;
  margin-top:20px;
}

.tips-grid {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:22px;
  margin-top:35px;
}

.tip {
  background:#151e18;
  padding:28px;
  border:1px solid #29382c;
  border-radius:8px;
}

.tip h3 {
  color:#e9b65b;
  margin:12px 0;
}

.tip p {
  color:#aab2a8;
  font-size:14px;
  line-height:1.8;
}

footer {
  background:#080d0a;
  text-align:center;
  padding:45px 20px;
  color:#9ba49a;
  line-height:2;
}

footer strong { color:#e9b65b; }

@media(max-width:900px) {
  .fort-grid { grid-template-columns:repeat(2,1fr); }
  .history-content { grid-template-columns:1fr; }
  .tips-grid { grid-template-columns:1fr 1fr; }
}

@media(max-width:600px) {
  nav { padding:0 5%; }
  nav ul { gap:12px; }
  nav a { font-size:11px; }
  .logo { font-size:19px; }
  .hero { min-height:570px; padding:75px 7%; }
  .stats { padding:30px 5%; }
  .stat h2 { font-size:23px; }
  section { padding:65px 6%; }
  .fort-grid { grid-template-columns:1fr; }
  .tips-grid { grid-template-columns:1fr; }
  .search { width:100%; }
}
</style>
</head>

<body>

<nav>
  <div class="logo">SAHYADRI<span> TRAILS</span></div>
  <ul>
    <li><a href="#home">Home</a></li>
    <li><a href="#forts">Explore Forts</a></li>
    <li><a href="#history">History</a></li>
    <li><a href="#tips">Trek Tips</a></li>
  </ul>
</nav>

<header class="hero" id="home">
  <div class="hero-content">
    <div class="tag">THE SPIRIT OF MAHARASHTRA</div>
    <h1>Where History<br>Meets <span>Adventure.</span></h1>
    <p>
      From ancient Maratha strongholds to breathtaking
      mountain trails, discover the incredible forts of
      Maharashtra and experience the magic of Sahyadri.
    </p>
    <div class="hero-buttons">
      <a href="#forts" class="btn btn-primary">Explore Forts →</a>
      <a href="#history" class="btn btn-outline">Discover History</a>
    </div>
  </div>
</header>

<div class="stats">
  <div class="stat">
    <h2>350+</h2>
    <p>Historic Forts in Maharashtra</p>
  </div>
  <div class="stat">
    <h2>100%</h2>
    <p>Adventure Spirit</p>
  </div>
  <div class="stat">
    <h2>Sahyadri</h2>
    <p>Mountains of Maharashtra</p>
  </div>
</div>

<section id="forts">
  <div class="explore-header">
    <div>
      <div class="section-label">YOUR NEXT ADVENTURE</div>
      <h2 class="section-title">Explore Legendary Forts</h2>
      <p class="section-desc">
        Discover amazing destinations, explore historic
        architecture and find your next trekking adventure.
      </p>
    </div>
    <input class="search" id="search"
      placeholder="Search your favourite fort...">
  </div>

  <div class="filters">
    <button class="filter active" data-filter="All">All Forts</button>
    <button class="filter" data-filter="Easy">Easy</button>
    <button class="filter" data-filter="Moderate">Moderate</button>
    <button class="filter" data-filter="Difficult">Difficult</button>
  </div>

  <div class="fort-grid" id="fortGrid"></div>
</section>

<section class="history" id="history">
  <div class="history-content">
    <img src="https://shrisai.in/images/raigad.jpg"
      alt="Historic Raigad Fort">
    <div>
      <div class="section-label">A LEGACY OF COURAGE</div>
      <h2 class="section-title">Walk Through History</h2>
      <p>
        Maharashtra's forts are more than stone walls and
        ancient gateways. They represent courage, leadership,
        strategic brilliance and the extraordinary legacy
        of the Maratha Empire.
      </p>
      <p>
        Explore hill forts, sea forts and mountain strongholds
        that tell stories of a remarkable past.
      </p>
    </div>
  </div>
</section>

<section id="tips">
  <div class="section-label">TREK SMART. TREK SAFE.</div>
  <h2 class="section-title">Essential Trekking Tips</h2>
  <p class="section-desc">
    Prepare well before exploring the beautiful Sahyadris.
  </p>

  <div class="tips-grid">
    <div class="tip">
      <h3>🎒 Carry Essentials</h3>
      <p>Carry drinking water, snacks, a first-aid kit, a torch and comfortable trekking shoes.</p>
    </div>
    <div class="tip">
      <h3>🌦️ Check Weather</h3>
      <p>Check local weather forecasts and avoid exposed trails during heavy rain, lightning or dangerous conditions.</p>
    </div>
    <div class="tip">
      <h3>🧭 Trek Responsibly</h3>
      <p>Follow marked trails, respect historic structures, avoid littering and consider trekking with an experienced guide.</p>
    </div>
  </div>
</section>

<footer>
  <div class="logo">SAHYADRI TRAILS</div>
  <p>Discover the forts. Celebrate the heritage. Love the Sahyadris.</p>
  <p>© 2026 Sahyadri Trails | Maharashtra, India</p>
</footer>

<script>
const forts = ${JSON.stringify(forts)};

let activeFilter = 'All';

function renderForts() {
  const search = document.getElementById('search').value.toLowerCase();

  const filtered = forts.filter(f => {
    const matchesSearch =
      f.name.toLowerCase().includes(search) ||
      f.district.toLowerCase().includes(search);

    const matchesFilter =
      activeFilter === 'All' || f.difficulty === activeFilter;

    return matchesSearch && matchesFilter;
  });

  document.getElementById('fortGrid').innerHTML =
    filtered.map(f => \`
      <article class="fort-card">
        <div class="image-wrap">
          <img src="\${f.image}" alt="\${f.name}" loading="lazy"
            onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000'">
        </div>
        <div class="card-content">
          <span class="difficulty">\${f.difficulty} TREK</span>
          <h3>\${f.name}</h3>
          <p>\${f.description}</p>
          <div class="details">
            <span>📍 \${f.district}</span>
            <span>🏔️ \${f.type}</span>
          </div>
          <div class="details">
            <span>🌤️ \${f.season}</span>
          </div>
        </div>
      </article>
    \`).join('');

  if (!filtered.length) {
    document.getElementById('fortGrid').innerHTML =
      '<p>No forts found. Try another search.</p>';
  }
}

document.getElementById('search').addEventListener('input', renderForts);

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active').classList.remove('active');
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    renderForts();
  });
});

renderForts();
</script>

</body>
</html>
  `);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('SAHYADRI TRAILS running on port ' + PORT);
});

module.exports = app;
