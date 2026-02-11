function Doctor(){

const doc=[{ id: 1, name: "Dr.Vaishu", specialist: "cardiologist" },
    { id: 2, name: "Dr.Santhosh", specialist: "pathologist" },
    { id: 3, name: "Dr.Surya", specialist: "dermatologist" },
    { id: 4, name: "Dr.Shobi", specialist: "pediatrician" }]
    return(
        <>
            <center>
                <table>
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>name</th>
                            <th>specialist</th>
                        </tr>
                    </thead>
                    <tbody>
                        {doc.map((c)=>(
                            <tr key={c.id}>
                                <td>{c.id}</td>
                                <td>{c.name}</td>
                                <td>{c.specialist}</td>
                            </tr>

                        )
                        )}
                    </tbody>
                </table>
            </center>
        </>
    )
}
export default Doctor;