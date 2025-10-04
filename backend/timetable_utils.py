def generate_timetable(students, subjects, periods_per_day=6):
    timetable = {}
    for student in students:
        name = student["name"]
        chosen_subjects = student["subjects"]  # now always a list
        timetable[name] = []
        for i in range(periods_per_day):
            subj = chosen_subjects[i % len(chosen_subjects)]
            timetable[name].append(subj)
    return timetable
