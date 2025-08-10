  function Cart({children, title ,text}) {
    return (
        <div className="card" style={{width: "18rem"}}>
            {children}
            <div className="card-body">
                <h3>{title}</h3>
                <p>{text}</p>
                <a href="/#" className="btn btn-primary">
                    Go somewhere
                </a>

            </div>
        </div>
    )
  }

  export default Cart;