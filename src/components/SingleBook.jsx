import { Component } from 'react'
import { Card } from 'react-bootstrap'

class SingleBook extends Component {
  state = {
    selected: false,
  }

  // Il nuovo valore dipende dal precedente: setState con funzione
  toggle = () => this.setState((prev) => ({ selected: !prev.selected }))

  render() {
    const { book } = this.props
    return (
      <Card
        className={'book-cover' + (this.state.selected ? ' selected' : '')}
        onClick={this.toggle}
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
