import { useEffect, useState } from 'react';
import { api } from './services/api';

const money = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

function Link({ to, navigate, className = '', children }) {
  function followLink(event) {
    if (
      event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
    ) return;
    event.preventDefault();
    navigate(to);
  }

  return <a href={to} className={className} onClick={followLink}>{children}</a>;
}

function Header({ route, itemCount, navigate }) {
  const links = [
    { path: '/', label: 'Início' },
    { path: '/produtos', label: 'Produtos' },
    { path: '/sacola', label: `Sacola (${itemCount})` },
  ];

  return (
    <nav className="navbar">
      <Link to="/" navigate={navigate} className="logo">🐾 Pet Shop</Link>
      <div className="nav-links">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            navigate={navigate}
            className={
              route === link.path || (link.path === '/produtos' && route.startsWith('/produtos/'))
                ? 'link link-ativo'
                : 'link'
            }
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

function ProductCard({ product, quantity, navigate, onAdd }) {
  return (
    <article className="card">
      <Link to={`/produtos/${product.id}`} navigate={navigate} className="product-link">
        <div className="product-image">
          <span>{product.emoji}</span>
          <small>{product.category}</small>
        </div>
        <div className="product-info">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <div className="product-footer">
            <div>
              <strong>{money(product.price)}</strong>
              <small>{product.stock} em estoque</small>
            </div>
            <span className="details-link">Ver detalhes →</span>
          </div>
        </div>
      </Link>
      <button
        className="add-button"
        onClick={() => onAdd(product)}
        disabled={quantity >= product.stock}
      >
        + Adicionar à sacola
      </button>
    </article>
  );
}

function HomePage({ products, cart, loading, error, navigate, onAdd }) {
  return (
    <>
      <section className="home-featured">
        <div className="section-title">
          <div>
            <p className="small-title">ESCOLHIDOS COM CARINHO</p>
            <h2>Destaques da loja</h2>
          </div>
          <Link to="/produtos" navigate={navigate} className="text-link">Ver todos →</Link>
        </div>
        {loading ? (
          <p>Carregando produtos…</p>
        ) : error ? (
          <p className="notice error">{error}</p>
        ) : (
          <div className="product-grid featured-grid">
            {products.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={cart[product.id] || 0}
                navigate={navigate}
                onAdd={onAdd}
              />
            ))}
          </div>
        )}
      </section>

      <section className="how-it-works" id="como-funciona">
        <p className="small-title">SIMPLES ASSIM</p>
        <h2>Como comprar</h2>
        <div className="steps">
          <article><b>1</b><strong>Escolha</strong><p>Encontre os produtos preferidos do seu pet.</p></article>
          <article><b>2</b><strong>Calcule o frete</strong><p>Informe seu CEP para ver o valor da entrega.</p></article>
          <article><b>3</b><strong>Finalize</strong><p>Confirme seu pedido na sacola.</p></article>
        </div>
      </section>
    </>
  );
}

function ProductsPage({ products, cart, loading, error, navigate, onAdd }) {
  return (
    <section>
      <div className="page-heading">
        <p className="small-title">ESCOLHA COM CARINHO</p>
        <h1>Produtos</h1>
        <p>Encontre o que seu pet precisa.</p>
      </div>

      {loading ? (
        <p>Carregando produtos…</p>
      ) : error ? (
        <p className="notice error">{error}</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={cart[product.id] || 0}
              navigate={navigate}
              onAdd={onAdd}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function ProductDetailsPage({ product, loading, error, navigate, quantity, onAdd }) {
  if (loading) return <p>Carregando produto…</p>;
  if (error) return <p className="notice error">{error}</p>;
  if (!product) {
    return (
      <section className="product-not-found">
        <h1>Produto não encontrado</h1>
        <Link to="/produtos" navigate={navigate} className="main-button">
          Voltar aos produtos
        </Link>
      </section>
    );
  }

  return (
    <section className="product-detail-page">
      <Link to="/produtos" navigate={navigate} className="back-link">
        ← Voltar aos produtos
      </Link>
      <div className="product-detail">
        <div className="detail-image"><span>{product.emoji}</span></div>
        <div className="detail-info">
          <p className="small-title">{product.category.toUpperCase()}</p>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.description}</p>
          <p className="detail-stock">{product.stock} unidades disponíveis</p>
          <p className="detail-price">{money(product.price)}</p>
          <button
            className="main-button"
            onClick={() => onAdd(product)}
            disabled={quantity >= product.stock}
          >
            {quantity >= product.stock ? 'Estoque esgotado' : '+ Adicionar à sacola'}
          </button>
          <Link to="/sacola" navigate={navigate} className="text-link detail-cart-link">
            Ir para a sacola →
          </Link>
        </div>
      </div>
    </section>
  );
}

function CartPage({
  items,
  count,
  subtotal,
  name,
  postalCode,
  quote,
  message,
  order,
  busy,
  navigate,
  setName,
  setPostalCode,
  onChangeQuantity,
  onCalculateShipping,
  onPlaceOrder,
  onCloseOrder,
}) {
  return (
    <section className="cart-section cart-page">
      <p className="small-title">RESUMO DA COMPRA</p>
      <h1>Sacola ({count})</h1>

      {order && (
        <div className="notice success">
          Pedido confirmado! #{order.id.slice(0, 8)} — total {money(order.total)}.
          <button onClick={onCloseOrder} aria-label="Fechar aviso">×</button>
        </div>
      )}

      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Sua sacola está vazia.</p>
          <Link to="/produtos" navigate={navigate} className="main-button">
            Ir para produtos
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map(({ product, quantity }) => (
              <div className="cart-row" key={product.id}>
                <span>{product.emoji} {product.name}</span>
                <div className="cart-quantity">
                  <button onClick={() => onChangeQuantity(product, -1)} aria-label="Diminuir quantidade">−</button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => onChangeQuantity(product, 1)}
                    disabled={quantity >= product.stock}
                    aria-label="Aumentar quantidade"
                  >+</button>
                </div>
                <strong>{money(product.price * quantity)}</strong>
              </div>
            ))}
          </div>

          <form className="checkout" onSubmit={onPlaceOrder}>
            <div className="subtotal"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
            <label htmlFor="customer-name">Seu nome</label>
            <input
              id="customer-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nome para o pedido"
              minLength={2}
              required
            />
            <label htmlFor="postal-code">CEP de entrega</label>
            <input
              id="postal-code"
              value={postalCode}
              onChange={(event) => setPostalCode(event.target.value)}
              placeholder="00000-000"
              inputMode="numeric"
              required
            />
            {quote && (
              <p className="shipping-info">
                Frete: {money(quote.price)} · até {quote.estimated_days} dias úteis
              </p>
            )}
            {message && <p className="form-error" role="alert">{message}</p>}
            <div className="checkout-buttons">
              <button type="button" onClick={onCalculateShipping} disabled={busy}>
                {busy && !quote ? 'Calculando…' : 'Calcular frete'}
              </button>
              <button type="submit" disabled={busy || !quote}>
                {busy && quote ? 'Enviando…' : 'Finalizar pedido'}
              </button>
            </div>
            {quote && <p className="total">Total: <strong>{money(quote.total)}</strong></p>}
          </form>
        </>
      )}
    </section>
  );
}

function currentRoute() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [name, setName] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [quote, setQuote] = useState(null);
  const [message, setMessage] = useState('');
  const [productError, setProductError] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.getProducts()
      .then(setProducts)
      .catch((error) => setProductError(error.message))
      .finally(() => setLoading(false));

    function updateRoute() {
      setRoute(currentRoute());
    }

    window.addEventListener('popstate', updateRoute);
    return () => window.removeEventListener('popstate', updateRoute);
  }, []);

  function navigate(path) {
    if (currentRoute() !== path) window.history.pushState({}, '', path);
    setRoute(path);
    window.scrollTo(0, 0);
  }

  const items = products
    .filter((product) => cart[product.id])
    .map((product) => ({ product, quantity: cart[product.id] }));
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  function changeQuantity(product, amount) {
    setQuote(null);
    setMessage('');
    setCart((current) => {
      const quantity = (current[product.id] || 0) + amount;
      if (quantity <= 0) {
        const next = { ...current };
        delete next[product.id];
        return next;
      }
      if (quantity > product.stock) return current;
      return { ...current, [product.id]: quantity };
    });
  }

  async function calculateShipping() {
    setBusy(true);
    setMessage('');
    setQuote(null);
    try {
      const result = await api.quoteShipping({
        postalCode,
        items: items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
      });
      setQuote(result);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function placeOrder(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const created = await api.createOrder({
        customerName: name,
        postalCode,
        items: items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
      });
      setOrder(created);
      setCart({});
      setQuote(null);
      setName('');
      setPostalCode('');
      api.getProducts().then(setProducts).catch(() => {});
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  let page;
  if (route === '/') {
    page = (
      <HomePage
        products={products}
        cart={cart}
        loading={loading}
        error={productError}
        navigate={navigate}
        onAdd={(product) => changeQuantity(product, 1)}
      />
    );
  } else if (route === '/produtos') {
    page = (
      <ProductsPage
        products={products}
        cart={cart}
        loading={loading}
        error={productError}
        navigate={navigate}
        onAdd={(product) => changeQuantity(product, 1)}
      />
    );
  } else if (route.startsWith('/produtos/')) {
    const productId = decodeURIComponent(route.slice('/produtos/'.length));
    const product = products.find((item) => item.id === productId);
    page = (
      <ProductDetailsPage
        product={product}
        loading={loading}
        error={productError}
        navigate={navigate}
        quantity={product ? cart[product.id] || 0 : 0}
        onAdd={(item) => changeQuantity(item, 1)}
      />
    );
  } else if (route === '/sacola') {
    page = (
      <CartPage
        items={items}
        count={count}
        subtotal={subtotal}
        name={name}
        postalCode={postalCode}
        quote={quote}
        message={message}
        order={order}
        busy={busy}
        navigate={navigate}
        setName={setName}
        setPostalCode={(value) => { setPostalCode(value); setQuote(null); }}
        onChangeQuantity={changeQuantity}
        onCalculateShipping={calculateShipping}
        onPlaceOrder={placeOrder}
        onCloseOrder={() => setOrder(null)}
      />
    );
  } else {
    page = (
      <section className="intro">
        <h1>Página não encontrada</h1>
        <Link to="/" navigate={navigate} className="main-button">Voltar ao início</Link>
      </section>
    );
  }

  return (
    <div>
      <Header route={route} itemCount={count} navigate={navigate} />
      <main className="content">{page}</main>
      <footer className="footer">Pet Shop - Trabalho AV3</footer>
    </div>
  );
}
