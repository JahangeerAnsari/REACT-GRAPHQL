import "./App.css";
import { useQuery, gql } from "@apollo/client";

const GET_USERS = gql`
  query GetUsers {
    getUsers {
      name
      age
      # Ensure these fields exist in your Schema, or the query will fail
      # email 
      # isMarried
    }
  }
`;

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      name
      email
    }
  }
`;
const CREATE_USER = gql`
  mutation CreateUser($name:String!,$age:Int!,$isMarried:Boolean!,$email:String! ) {
    createUser(name:$name,age:$age,isMarried:$isMarried,email:$email) {
     
    }
  }
`;

function App() {
  const { data, error, loading } = useQuery(GET_USERS);
  const { data:createUser, error:errorCreateUser, loading :isLoading} = useQuery(CREATE_USER);
  
  // FIX 1: Pass ID as a String "4" because GraphQL ID type expects a string
  // FIX 2: Ensure variables object is correctly structured
  const { 
    data: getUserByIdData, 
    error: getUserByIdError, 
    loading: getUserByIdDataLoading 
  } = useQuery(GET_USER_BY_ID, {
    variables: { id: 2 }, 
  });

  // Handle Loading/Error for the main list
  if (loading) return <p>Loading Users List...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h3>Hello from GraphQL</h3>

      {/* FIX 3: Section for Single User */}
      <div style={{ border: '1px solid blue', padding: '10px', marginBottom: '20px' }}>
        <h4>Single User Detail</h4>
        {getUserByIdDataLoading ? (
          <p>Loading Single User...</p>
        ) : getUserByIdError ? (
          <p>Error: {getUserByIdError.message}</p>
        ) : getUserByIdData?.getUserById ? (
          <>
            <p><strong>ID:</strong> {getUserByIdData.getUserById.id}</p>
            <p><strong>Name:</strong> {getUserByIdData.getUserById.name}</p>
            <p><strong>Email:</strong> {getUserByIdData.getUserById.email}</p>
          </>
        ) : (
          <p>No user found with that ID.</p>
        )}
      </div>

      <hr />

      {/* Users List */}
      <span>All Users Details:</span>
      <div>
        {data.getUsers.map((user, index) => (
          <div key={index} style={{ marginBottom: '10px', borderBottom: '1px solid #eee' }}>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            {/* Note: Ensure these were requested in GET_USERS query above */}
            <p>Email: {user.email}</p>
            <p>Married: {user.isMarried ? "Yes" : "No"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;