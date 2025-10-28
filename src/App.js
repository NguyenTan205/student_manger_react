import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      studentList: [],
      form: { name: "", phone: "", email: "" },
      isValid: false,
      indexSelected: -1,
    };
  }

  checkInvalidForm = () => {
    const { name, phone, email } = this.state.form;
    const value = name && phone && email && /^\d+$/.test(phone);
    this.setState({
      isValid: value,
    });
  };

  handleChange = (event) => {
    this.setState(
      (state) => {
        const form = { ...state.form };
        form[event.target.name] = event.target.value;
        return { form };
      },
      () => this.checkInvalidForm()
    );
  };

  handleSelect = (studentSelected, index) => {
    this.setState({
      form: JSON.parse(JSON.stringify(studentSelected)),
      indexSelected: index,
    });
  };

  handleSubmit = () => {
    if (this.state.isValid) {
      const newList = [...this.state.studentList];
      if (this.state.indexSelected > -1) {
        // Edit
        newList.splice(this.state.indexSelected, 1, this.state.form);
      } else {
        // Add
        newList.push(this.state.form);
      }
      this.setState({
        studentList: newList,
        form: { name: "", phone: "", email: "" },
        isValid: false,
        indexSelected: -1,
      });
    } else {
      alert("Vui lòng nhập đầy đủ thông tin hợp lệ!");
    }
  };

  handleDelete = (index) => {
    const newList = [...this.state.studentList];
    newList.splice(index, 1);
    this.setState({ studentList: newList });
  };

  render() {
    const { studentList, form } = this.state;

    return (
      <div className="App">
        <h1>Student Management</h1>

        <div className="form-container">
          <div>
            <label>Name: </label>
            <input name="name" value={form.name} onChange={this.handleChange} placeholder="Enter name" />
          </div>
          <div>
            <label>Phone: </label>
            <input type="number" name="phone" value={form.phone} onChange={this.handleChange} placeholder="Enter phone" />
          </div>
          <div>
            <label>Email: </label>
            <input name="email" value={form.email} onChange={this.handleChange} placeholder="Enter email" />
          </div>
          <button onClick={this.handleSubmit}> {this.state.indexSelected > -1 ? "Update" : "Submit"}</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {studentList.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>No data</td>
              </tr>
            ) : (
              studentList.map((student, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.phone}</td>
                  <td>{student.email}</td>
                  <td>
                    <button onClick={() => this.handleSelect(student, index)}>Edit</button>
                    <button onClick={() => this.handleDelete(index)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  }
}

export default App;
