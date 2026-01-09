import Container from 'react-bootstrap/Container';

function Sections({ items }) {
    return (
        < Container fluid className="mt-5">
            {items.map((item) => (
                <div
                    key={item.id}
                    id={item.id}
                    className="p-3 border mb-3"
                >
                    {item.text}
                </div>
            ))}
        </Container>
    );
}

export default Sections;
