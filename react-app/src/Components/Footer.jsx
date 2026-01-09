import Container from "react-bootstrap/Container";

function Footer() {
    return (
        <footer className="bg-dark text-light py-3 mt-5 border-top">
            <Container fluid>
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
                    <small>© {new Date().getFullYear()} FundingPips</small>
                    <small>Punuar nga Klajdi Muzhaqi</small>
                </div>
            </Container>
        </footer>
    );
}

export default Footer;
