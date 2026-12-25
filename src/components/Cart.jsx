import React, { Component } from "react";

class Cart extends Component {
  render() {
    return (
      <div className="cart">

        <h2>Shopping Cart</h2>

        {this.props.cart.length === 0 ? (
          <p>Your cart is empty!</p>
        ) : (
          this.props.cart.map((item) => (
            <div key={item.id}>

              <p>
                {item.name} - ₹{item.price}
                {" "} x {item.quantity}
              </p>

              <button
                onClick={() => this.props.increase(item.id)}
              >
                +
              </button>

              <button
                onClick={() => this.props.decrease(item.id)}
              >
                -
              </button>

            </div>
          ))
        )}

        <h3>Total: ₹{this.props.total}</h3>

      </div>
    );
  }
}

export default Cart;