import { Link } from 'react-router-dom';
import { Action, Picture } from '../components/Editorial';
import { balanceMiLineup, products } from '../data/products';

export default function ProductCatalog() {
  return (
    <div className="product-catalog">
      <header className="shell catalog-intro">
        <div>
          <h1 lang="en">Products</h1>
          <p>국내산 쌀로 만든 커피와 매일 먹는 밥을 위한 쌀 라인업을 소개합니다.</p>
        </div>
        <nav className="catalog-nav" aria-label="제품 바로가기">
          {products.map(({ id, title }) => <Link key={id} to={'#' + id}>{title} <span aria-hidden="true">↓</span></Link>)}
        </nav>
      </header>
      <div className="shell catalog-products">
        {products.map((product, index) => (
          <section className="catalog-product" id={product.id} key={product.id} aria-labelledby={product.id + '-title'}>
            <figure>
              <Picture image={product.image} eager={index === 0} />
              <figcaption>제품 연출 이미지</figcaption>
            </figure>
            <div className="catalog-copy">
              <p className="catalog-category">{product.category}</p>
              <h2 id={product.id + '-title'} lang="en">{product.title}</h2>
              <p className="catalog-description">{product.description}</p>
              <ul className="catalog-highlights">
                {product.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              {product.id === 'balance-mi' && <div className="catalog-lineup">
                <h3>Balance Mi 라인업</h3>
                <ul>{balanceMiLineup.map(({ name, description }) => <li key={name}><strong>{name}</strong><span>{description}</span></li>)}</ul>
              </div>}
            </div>
          </section>
        ))}
        <div className="catalog-contact"><Action to="/contact">제품 문의</Action></div>
      </div>
    </div>
  );
}
