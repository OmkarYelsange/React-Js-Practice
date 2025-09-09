function AddTodo() {
  return (
    <div class="container ocontainer">
      <div class="row">
        <div class="col-5">
          <input type="text" placeholder="Enter Your Task" />
        </div>
        <div class="col-4">
          <input type="date" />
        </div>
        <div class="col-3">
          <button type="button" class="btn btn-success obutton">
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTodo;
