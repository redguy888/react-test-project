export default function Table({onOpen, data}){

    console.log("client in Table", data)

    return (
        <div className="overflow-x-auto mt-20 ml-10">
  <table className="table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Job</th>
        <th>Rate</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}

        {data.map((client)=>(
        <tr>
            <th>{client.id}</th>
            <td>{client.name}</td>
            <td>{client.email}</td>
            <td>{client.job}</td>
            <td>{client.rate}</td>
            <td>
                <button className={`btn rounded-full w-20 ${client.status == "true" || client.status == "active" ? `btn-primary`: `btn-outline btn-primary`}`}>
                {client.status ? `active`: `inactive`}
                </button>
            </td>
            <td>
            <button className="btn btn-lg" onClick = {onOpen}>Update</button>
            </td>
            <td>
            <button className="btn btn-lg">Delete</button>
            </td>
        </tr>
        ))}
    </tbody>
  </table>
</div>
    );
}