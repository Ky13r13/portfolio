#include <iostream>
#include <vector>
#include <string>
#include <fstream>
#include <sstream>
#include <numeric>
#include <optional>
#include <algorithm>

// Helper to trim leading/trailing whitespace
static std::string trim(const std::string& s) {
    auto start = s.find_first_not_of(" \t\r\n");
    if (start == std::string::npos) return "";
    auto end = s.find_last_not_of(" \t\r\n");
    return s.substr(start, end - start + 1);
}

// pt1
class StudentGrades {
public:
    std::string name;
    std::vector<double> grades;

    // handles empty case
    double average() const {
        if (grades.empty()) return 0.0;
        double sum = std::accumulate(grades.begin(), grades.end(), 0.0);
        return sum / grades.size();
    }

    // Maps numeric average to letter grade
    char grade() const {
        double avg = average();
        if (avg >= 90.0) return 'A';
        if (avg >= 80.0) return 'B';
        if (avg >= 70.0) return 'C';
        if (avg >= 60.0) return 'D';
        return 'F';
    }
};

//pt 2
class CourseGrades {
private:
    std::vector<StudentGrades> students;

public:
    // parse CSV data manually
    static CourseGrades from_file(const std::string& file_path) {
        CourseGrades course;
        std::ifstream file(file_path);
        if (!file.is_open()) return course;

        std::string line;
        while (std::getline(file, line)) {
            std::stringstream ss(line);
            std::string token;
            
            if (!std::getline(ss, token, ',')) continue;
            
            StudentGrades sg;
            sg.name = trim(token);
            if (sg.name.empty()) continue;

            while (std::getline(ss, token, ',')) {
                try {
                    sg.grades.push_back(std::stod(trim(token)));
                } catch (...) { /* Skip unparseable scores */ }
            }
            course.students.push_back(sg);
        }
        return course;
    }

    // Averages the N-th grade
    std::optional<double> average(size_t n) const {
        if (n == 0) return std::nullopt;
        
        double sum = 0.0;
        size_t count = 0;
        
        for (const auto& student : students) {
            if (n - 1 < student.grades.size()) {
                sum += student.grades[n - 1];
                count++;
            }
        }
        
        if (count == 0) return std::nullopt;
        return sum / count;
    }

    // Looks up a student by name 
    std::optional<StudentGrades> student(const std::string& name) const {
        for (const auto& s : students) {
            if (s.name == name) return s;
        }
        return std::nullopt;
    }
};

// pt3
class Course {
public:
    std::string catalog_number;
    std::string title;
    std::string instructor;
    std::string time; 
    std::string days; 
};

class CourseSchedule {
private:
    std::vector<Course> courses;

public:
    //Constructor
    CourseSchedule() = default;

    //Adds a course to the schedule
    void add(const Course& course) {
        courses.push_back(course);
    }

    // Returns total tracked courses
    size_t size() const {
        return courses.size();
    }

    // Clears the schedule
    void clear() {
        courses.clear();
    }

    // Queries courses at specific time/day safely
    std::vector<Course> courses_at(const std::string& time, const std::string& days) const {
        std::vector<Course> result;
        for (const auto& c : courses) {
            if (c.time == time && c.days == days) {
                result.push_back(c);
            }
        }
        return result;
    }
};

int main() {
    
    std::ofstream outfile("grades.txt");
    outfile << "kyler, 100.0, 80.0, 80\n";
    outfile << "jordan, 70, 75.5, 73\n";
    outfile.close();

    
    std::cout << "--- Testing Grades ---\n";
    CourseGrades cg = CourseGrades::from_file("grades.txt");
    
    
    auto event1_avg = cg.average(1);
    if (event1_avg) {
        std::cout << "Average for Event 1: " << *event1_avg << "\n";
    }

    auto pete = cg.student("Kyler");
    if (pete) {
        std::cout << "Kyler overall average: " << pete->average() << "% \n";
        std::cout << "Kyler letter grade: " << pete->grade() << "\n";
    }

    std::cout << "\n--- Testing Schedule ---\n";
    CourseSchedule schedule;
    
    // Add some dummy courses
    schedule.add({"CS101", "Intro to C++", "yogurt", "1800", "MW"});
    schedule.add({"CS102", "Data Structures", "beef", "815", "TTH"});
    schedule.add({"CS201", "Algorithms", "broccoli", "1800", "MW"});

    auto evening_classes = schedule.courses_at("1800", "MW");
    std::cout << "Found " << evening_classes.size() << " classes at 1800 on MW.\n";
    for (const auto& c : evening_classes) {
        std::cout << " - " << c.catalog_number << ": " << c.title << "\n";
    }

    return 0;
}