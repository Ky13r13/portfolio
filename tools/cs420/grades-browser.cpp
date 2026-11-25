#include <cstdio>
#include <iomanip>

#include <emscripten.h>

// Reuse the classroom types without running its hardcoded console test harness.
#define main classroom_test_main
#include "main.cpp"
#undef main

EM_JS(void, show_grade_result, (const char* text), {
    Module['showOutput'](UTF8ToString(text));
});

extern "C" {
EMSCRIPTEN_KEEPALIVE void calculate_grades(const char* csv, int assignment, const char* name) {
    const char* path = "portfolio-grades.csv";
    std::ofstream file(path);
    file << csv;
    file.close();
    if (!file) {
        show_grade_result("The grade data could not be read.");
        return;
    }

    const auto course = CourseGrades::from_file(path);
    std::remove(path);

    std::ostringstream result;
    result << std::fixed << std::setprecision(2);
    const auto average = course.average(assignment);
    if (average) {
        result << "Assignment " << assignment << " average: " << *average << "%\n";
    } else {
        result << "No scores for assignment " << assignment << ".\n";
    }

    const auto student = course.student(name);
    if (student) {
        result << student->name << " overall average: " << student->average() << "%\n"
               << "Letter grade: " << student->grade();
    } else {
        result << "No student named " << name << ".";
    }
    show_grade_result(result.str().c_str());
}

EMSCRIPTEN_KEEPALIVE void find_courses(const char* time, const char* days) {
    CourseSchedule schedule;
    schedule.add({"CS101", "Intro to C++", "", "1800", "MW"});
    schedule.add({"CS102", "Data Structures", "", "0815", "TTH"});
    schedule.add({"CS201", "Algorithms", "", "1800", "MW"});

    const auto matches = schedule.courses_at(time, days);
    std::ostringstream result;
    if (matches.empty()) {
        result << "No sample classes match this time and day pattern.";
    } else {
        for (const auto& course : matches) {
            result << course.catalog_number << " · " << course.title << '\n';
        }
    }
    show_grade_result(result.str().c_str());
}
}
