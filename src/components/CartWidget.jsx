import React from "react";
function CartWidget() {
  return (
    <button className="btn btn-outline-light ms-3 position-relative">
      🛒
      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
        2
      </span>
    </button>
  );
}

export default CartWidget;
