function ItemCard(props) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
      }}
    >
      <h3>{props.name}</h3>
      <p>分類：{props.category}</p>
      <p>{props.description}</p>
    </div>
  );
}

export default ItemCard;