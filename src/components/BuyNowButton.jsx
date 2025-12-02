import "./BuyNowButton.css";

function BuyNowButton({ price }) {
  return (
    <button className="buy-btn">
      Buy Now ₹{price}
    </button>
  );
}

export default BuyNowButton;
