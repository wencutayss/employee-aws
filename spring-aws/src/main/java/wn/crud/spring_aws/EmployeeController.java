package wn.crud.spring_aws;

import org.springframework.web.bind.annotation.*;
import wn.crud.spring_aws.entity.Employee;
import wn.crud.spring_aws.service.EmployeeServiceImpl;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:5173") // Vite
public class EmployeeController {

    EmployeeServiceImpl employeeServiceImpl;
    
    public EmployeeController(EmployeeServiceImpl employeeServiceImpl) {
        this.employeeServiceImpl = employeeServiceImpl;
    }
    

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeServiceImpl.getAllEmployees();
    }

    @GetMapping("/{id}")
    public Employee getEmployee(@PathVariable Long id) {
        return employeeServiceImpl.getEmployeeById(id);
    }

    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) {
        return employeeServiceImpl.createEmployee(employee);
    }


    @PutMapping("/{id}")
    public Employee updateEmployee(
            @PathVariable Long id,
            @RequestBody Employee employee) {
                
                return employeeServiceImpl.updateEmployee(id, employee);
            }

    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        employeeServiceImpl.deleteEmployee(id);
    }
}