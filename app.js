// Load Express and Handlebars
const express = require('express');
const exphbs = require('express-handlebars');

// Instantiate Express
const app = express();

const PORT = 3000;

// Configure Handlebars
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'default',
    layoutsDir: 'views/layouts',
    partialsDir: 'views/partials',
    helpers: {
      euro: (amount) => '€' + Number(amount).toFixed(2),
    },
  })
);

// Load the product catalogue
const products = require('./data/products.json');

// Configure the view engine
app.set('view engine', 'hbs');
app.set('views', 'views');

// Serve static files
app.use(express.static('public'));

// ---------- Home page ----------

app.get('/', (req, res) => {
  const state = { home: true };
  const head = { title: 'Home - KM Clothing' };

  const featuredProducts = products.slice(0, 3);
  res.render('index', { state, head, featuredProducts });
});

// ---------- About page ----------

app.get('/about', (req, res) => {
  const state = { about: true };
  const head = { title: 'About Us - KM Clothing' };

  res.render('about', { state, head });
});

// ---------- Contact page ----------

app.get('/contact', (req, res) => {
  const state = { contact: true };
  const head = { title: 'Contact - KM Clothing' };

  res.render('contact', { state, head });
});

// ---------- Shop page ----------

app.get('/shop', (req, res) => {
  const state = { shop: true };
  const head = { title: 'Shop - KM Clothing' };

  res.render('shop', { state, head, products });
});

// ---------- Individual product page ----------

app.get('/product/:id', (req, res) => {
  const product = products.find((p) => p.id === req.params.id);

  if (!product) {
    const head = { title: 'Product not found' };
    return res.status(404).render('404', { head });
  }

  const state = { shop: true };
  const head = { title: product.name + ' - KM Clothing' };

  res.render('product', { state, head, product });
});

// ---------- Shopping cart ----------

app.get('/cart', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Your Cart - KM Clothing' };

  res.render('cart', { state, head });
});

// ---------- Checkout page ----------

app.get('/checkout', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Checkout - KM Clothing' };

  res.render('checkout', { state, head });
});

// ---------- Login page ----------

app.get('/login', (req, res) => {
  const state = { login: true };
  const head = { title: 'Login - KM Clothing' };

  res.render('login', { state, head });
});

// ---------- Register page ----------

app.get('/register', (req, res) => {
  const state = { register: true };
  const head = { title: 'Register - KM Clothing' };

  res.render('register', { state, head });
});

// ---------- Product API ----------

// Returns product data for the shopping cart and checkout
app.get('/api/products', (req, res) => {
  res.json(products);
});

// ---------- Start the server ----------

app.listen(PORT, (error) => {
  if (error) {
    if (error.code === 'EADDRINUSE') {
      console.error(
        `Port ${PORT} is already in use. Is the app already running in another terminal?`
      );
    } else {
      console.error('Server failed to start:', error.message);
    }

    process.exit(1);
  }

  console.log(`Server is running on http://localhost:${PORT}`);
});