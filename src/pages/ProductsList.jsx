import React, { useEffect, useState } from "react";

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch(import.meta.env.VITE_APP_BASE_URL + "/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []))
      .catch(() => setProducts([]));
  }, []);

  return (
    <div>
      <h2 className="mb-4">Products List</h2>
      <div className="row gy-3">
        {products.map((p) => (
          <div key={p.id} className="col-12 col-md-6 col-lg-4">
            <div className="card p-3 h-100">
              <h5>{p.title}</h5>
              <p className="text-truncate">{p.description}</p>
              <div className="fw-bold">${p.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
