function Form() {
    return (
        <>
            <form action=""  className="grid grid-cols-3 rounded-lg w-2/5 place-self-center space-y-10 space-x-5 gap-4 p-10 bg-blue-400">
                <label name="" className="col-span-1">Username</label>
                <input type="text" className="col-span-2"/>
                <label name="" className="col-span-1">E-mail</label>
                <input type="email" className="col-span-2"/>
                <label name="" className="col-span-1">Password</label>
                <input type="password" className="col-span-2"/>
                <label name="" className="col-span-1">Confirm Password</label>
                <input type="password" className="col-span-2"/>
            </form>
        </>
    )

}

export default Form