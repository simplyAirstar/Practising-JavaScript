const employees = [
 {id: 1, Name: 'John Doe', Age: 30, Department: 'IT', Salary: 50000, Specialization: 'Java'},
 {id: 2, Name: 'Jane Smith', Age: 25, Department: 'HR', Salary: 45000, Specialization: 'Python'},
 {id: 3, Name: 'Emily Davis', Age: 35, Department: 'Finance', Salary: 60000, Specialization: 'HTML'},
 {id: 4, Name: 'Michael Brown', Age: 28, Department: 'IT', Salary: 55000, Specialization: 'JavaScript'},
 {id: 5, Name: 'Alice Smith', Age: 32, Department: 'HR', Salary: 48000, Specialization: 'Java'},
 ];

 function displayEmployee() {
 const totalEmployees = employees.map(employee => 
 `<p>${employee.id}: ${employee.Name} - ${employee.Age} - ${employee.Department} - ${employee.Specialization} - ${employee.Salary}</p>`).join(' ');
  document.getElementById('employeesDetails').innerHTML = totalEmployees;
 }

 function calculateTotalSalaries() {
 const totalSalaries = employees.reduce((acc, employee) => acc + employee.Salary, 0);
 alert('Total Salaries: $' + totalSalaries); 
 }

 function displayHREmployees() {
 const hrEmployees = employees.filter(employee => employee.Department === 'HR');
 const hrEmployeesDisplay = hrEmployees.map(employee => 
 `<p>${employee.id}: ${employee.Name} - ${employee.Age} - ${employee.Department} - ${employee.Specialization} - ${employee.Salary}</p>`).join(' ');
 document.getElementById('employeesDetails').innerHTML = hrEmployeesDisplay;
 }

 function findEmployeeById(employeeId) {
 const foundEmployee = employees.find(employee => employee.id === employeeId);
  if(foundEmployee) {
  document.getElementById('employeesDetails').innerHTML = 
  `<p>${foundEmployee.id}: ${foundEmployee.Name} - ${foundEmployee.Age} - ${foundEmployee.Department} - ${foundEmployee.Specialization} - ${foundEmployee.Salary}</p>`;
  } else {
   document.getElementById('employeesDetails').innerHTML = 'No employee has been found with this ID';
  //alert('No employee has been found with this ID');
  }
 }

 function findSpecialization(employeeSpecialization) {
 const foundSpecialization = employees.find(employee => employee.Specialization === employeeSpecialization);
  if (foundSpecialization) {
  document.getElementById('employeesDetails').innerHTML = 
  `<p>${foundSpecialization.id}: ${foundSpecialization.Name} - ${foundSpecialization.Age} - ${foundSpecialization.Department} - ${foundSpecialization.Specialization} - ${foundSpecialization.Salary}</p>`;
  } else {
    document.getElementById('employeesDetails').innerHTML = 'No employee has been found with this Specialization';
  }
 }