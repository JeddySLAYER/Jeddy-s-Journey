function Form() {
    return (
        <>
            <div className="grid min-h-screen items-center">
                <form action=""  className="grid grid-cols-3 rounded-lg w-2/5 place-self-center space-y-10 space-x-5 p-10 bg-blue-100">
                    <label name="" className="col-span-1 font-serif">Username</label>
                    <input type="text" className="col-span-2 h-10 w-full active:"/>
                    <label name="" className="col-span-1 font-serif">E-mail</label>
                    <input type="email" className="col-span-2 h-10 w-full"/>
                    <label name="" className="col-span-1 font-serif">Password</label>
                    <input type="password" className="col-span-2 h-10 w-full"/>
                    <label name="" className="col-span-1 font-serif">Confirm Password</label>
                    <input type="password" className="col-span-2 h-10 w-full"/>
                </form>
            </div>
        </>
    )

}

export default Form