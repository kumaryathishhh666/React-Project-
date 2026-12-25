function Textarea(props) {
  return (
    <div className="textarea">

      <h3>{props.label}</h3>

      <textarea
        rows="4"
        cols="40"
        placeholder={props.placeholder}
        value={props.value}
        onChange={props.onChange}
      />

    </div>
  );
}

export default Textarea;