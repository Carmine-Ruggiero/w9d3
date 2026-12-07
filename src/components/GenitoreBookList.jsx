import { useState } from "react";
import { Row, Col } from "react-bootstrap";
import SingleBook from "./SingleBook";
import CommentArea from "./CommentArea";

const BookList = ({ books }) => {
  const [selectedAsin, setSelectedAsin] = useState(null);

  return (
    <Row>
      <Col md={8}>
        <Row>
          {books.map((book) => (
            <Col xs={12} md={4} key={book.asin} className="mb-3">
              <SingleBook
                book={book}
                selected={selectedAsin === book.asin}
                onSelect={() => setSelectedAsin(book.asin)}
              />
            </Col>
          ))}
        </Row>
      </Col>
      <Col md={4}>
        {selectedAsin && <CommentArea asin={selectedAsin} />}
      </Col>
    </Row>
  );
};
export default BookList;