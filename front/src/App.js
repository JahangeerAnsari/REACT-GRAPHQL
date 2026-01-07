import './App.css';
import {useQuery,useMutation,gql} from "@apollo/client";
const GET_USERS = gql`
query GetUsers{
getUsers{
  
  name
age
}
}
`
function App() {
  const {data,error,loading} = useQuery(GET_USERS);
  if(loading) return <p>Data loading</p>
  if(error) return <p>Error {error.message}</p>
  return (
    <>
    <h3>Hello from GraphQL</h3>
    <div>
      {data.getUsers.map((user) => (
        <div>
          <p>Name :{user.name}</p>
          <p>Age :{user.age}</p>
          <p>Email :{user.email}</p>
          <p>isMarried :{user.isMarried}</p>
        </div>
      ))}
    </div>
    </>
    
   
  );
}

export default App;
