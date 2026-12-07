import { Component } from 'react'
import { Card } from 'react-bootstrap'

class SingleBook extends Component {
  render() {
    const { book, selected, onSelect } = this.props
    return (
      <Card
        className={'book-cover' + (selected ? ' selected' : '')}
        onClick={onSelect}
      >
        <Card.Img variant="top" src={book.img} alt={book.title} />
        <Card.Body>
          <Card.Title className="fs-6">{book.title}</Card.Title>
        </Card.Body>
      </Card>
    )
  }
}

export default SingleBook