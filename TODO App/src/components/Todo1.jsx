function Todo1() {
  let TodoName = "Buy New Books";
  let TodoDate = "11/07/25";
  return (
    <div class="container ocontainer">
      <div class="row">
        <div class="col-5">{TodoName}</div>
        <div class="col-4">{TodoDate}</div>
        <div class="col-3">
          <button type="button" class="btn btn-danger obutton ">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default Todo1;
