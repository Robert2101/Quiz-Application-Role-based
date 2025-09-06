import { Link, useParams } from "react-router-dom";

export default function StudentNav() {
  const { id } = useParams();
  return (
    <div>
      <nav style={{ backgroundColor: '#343a40', padding: '10px' }}>
        <Link
          to={'/student-dashboard/' + id}
          style={{
            fontWeight: '500',
            fontSize: '2rem',
            fontFamily: 'Roboto Slab, serif',
            color: 'wheat',
            marginLeft: '10px',
            textDecoration: 'none'
          }}
        >
          Quiz Master
        </Link>

        <Link
          to='/'
          style={{
            color: 'white',
            fontSize: '1rem',
            marginRight: '20px',
            textDecoration: 'none'
          }}
        >
          Logout
        </Link>
      </nav>
    </div>
  );
}