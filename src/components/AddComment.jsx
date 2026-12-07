import { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";

const AddComment = ({ asin, onDone }) => {
  const [comment, setComment] = useState("");
  const [rate, setRate] = useState("1");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("https://striveschool-api.herokuapp.com/api/comments/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
        },
        body: JSON.stringify({ comment, rate, elementId: asin }),
      });
      if (res.ok) {
        setSent(true);
        setComment("");
        setRate("1");
        onDone();
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2">
        <Form.Label>Recensione</Form.Label>
        <Form.Control
          placeholder="Inserisci qui il testo"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Valutazione</Form.Label>
        <Form.Select value={rate} onChange={(e) => setRate(e.target.value)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </Form.Select>
      </Form.Group>
      <Button type="submit">Invia</Button>
      {sent && (
        <Alert variant="success" className="mt-2" dismissible onClose={() => setSent(false)}>
          Recensione inviata!
        </Alert>
      )}
    </Form>
  );
};
export default AddComment;