import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';

function Hero() {
    return (
        <div className="bg-light py-5 border-bottom">
            <Container fluid>
                <h1 className="mb-2">
                    FundingPips
                </h1>
                <p className="mb-4">
                    Build a clean React + Bootstrap layout with reusable components.
                </p>

                <div className="d-flex gap-2">
                    <Button variant="primary">Get Started</Button>
                    <Button variant="outline-primary">Learn More</Button>

                </div>
            </Container>
        </div>
    );
}

export default Hero;
