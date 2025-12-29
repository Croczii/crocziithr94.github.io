/*
  QUESTIONS FILE
  ----------------
  To add questions, copy an existing block and paste it below.
  - Use unique id values (1,2,3,...)
  - options: keys like "A","B","C","D" (or more/less)
  - correct: an array of correct option keys, e.g. ["B"] or ["A","C"]
  - explanation is optional (leave "" if not needed)
*/

const QUESTIONS = [
  {
    "id": 1,
    "question": "What background jobs are required to generate planned working time, auto approval, and the sending of results to payroll for negative time recorders? Note: 2 correct answers",
    "options": {
      "A": "Submit time Sheet Job",
      "B": "Time Sheet Generate Working Time Job",
      "C": "Synchronize Planned Working Times Job",
      "D": "Time Sheet Import External Times Job"
    },
    "correct": [
      "A","B"
    ],
    "explanation": ""
  },
{
    "id": 2,
    "question": "You need to send an alert to the HR admin if an employee is sick for more than 15 days. How would u define the reminder alert?",
    "options": {
      "A": "As a post save rule in the Time Type object definition",
      "B": "As a save rule in the Employee Time object definition",
      "C": "As a save rule in the Time Type object definition",
      "D": "As a post save rule in the Employee Time object definition"
    },
    "correct": [
      "D"
    ],
    "explanation": ""
  },
{
    "id": 3,
    "question": "When generating accruals for the current period, you need to cap the accruals to a maximum of 50 days.Which options can you choose when using the Cap Accrual rule function?Note: There are 2 correct answers to this question.",
    "options": {
      "A": "Cap Accrual(Maximum Accrual = 3, Account Balance limit = 50)",
      "B": "Cap Accrual(Maximum Accrual = accrual rule variable.amount, Account Balance limit = 400)",
      "C": "Cap Accrual(Maximum Accrual = 50, Account Balance limit = 5)",
      "D": "Cap Accrual(Maximum Accrual = accrual rule variable.amount, Account Balance limit = 50)"
    },
    "correct": [
      "A","D"
    ],
    "explanation": ""
  },
{
    "id": 4,
    "question": "As a consultant, you want to create a Time Collector with a Monthly frequency.What error do you see in the below configuration?",
    "options": {
      "A": "Time Collectors CANNOT be set up with Time Pay Type as Yes.",
      "B": "Time Collectors CANNOT be set up with Time Category as Calculated Time.",
      "C": "Time Collectors CANNOT be set up with UI Component as Yes.",
      "D": "Time Collectors CANNOT be set up WITHOUT Valuation Result Category."
    },
    "correct": [
      "A"
    ],
    "explanation": ""
  },
{
    "id": 5,
    "question": "You have a weekly accrual frequency and you want the accruals to be generated on the last day of the previous week.Which option will you select in the Time Account Type object?",
    "options": {
      "A": "Accrual creation offset[days] = 1",
      "B": "Accrual creation offset[days] = -1",
      "C": "Accrual creation offset[days] = 0",
      "D": "Accrual creation offset[days] = -2"
    },
    "correct": [
      "B"
    ],
    "explanation": ""
  },
{
    "id": 6,
    "question": "Under which object can you define whether a Time Type is a favorite Time Type?",
    "options": {
      "A": "Time Type",
      "B": "Available Time Type",
      "C": "Available Allowance type",
      "D": "Time Profile"
    },
    "correct": [
      "A"
    ],
    "explanation": ""
  },
{
    "id": 7,
    "question": "You import a leave request. In your import file, you set the Approval Status field to Pending.What happens after import?",
    "options": {
      "A": "A workflow is triggered automatically.",
      "B": "The approval status field is automatically set to Approved.",
      "C": "The import of the leave request fails.",
      "D": "The approval status field is in Pending status."
    },
    "correct": [
      "B"
    ],
    "explanation": ""
  },
{
    "id": 8,
    "question": "You have a total balance of 30 days at the beginning of January 2022. You take 10 days leave in December 2022.If you run the Time Account Snapshot report with March 31, 2022 as the end date, how many days are shown in taken and planned columns?",
    "options": {
      "A": "Taken = 0, Planned = 10",
      "B": "Taken = 0, Planned = 30",
      "C": "Taken = 10, Planned = 30",
      "D": "Taken = 10, Planned = 0"
    },
    "correct": [
      "A"
    ],
    "explanation": ""
  },
{
    "id": 9,
    "question": "The customer has a collective/union agreement that automatically provides employees with a 15 minute break for every 3 hours they work during a non-working day or public holiday.What break configuration is required in this case?",
    "options": {
      "A": "Create a Fixed Break and assign it to the employee's Job Info.",
      "B": "Create a Dynamic Break and assign it to the employee's Workschedule.",
      "C": "Create a Fixed Break in the employee's Workschedule.",
      "D": "Create a Dynamic Break and assign it to the employee's Job Info."
    },
    "correct": [
      "B"
    ],
    "explanation": ""
  },
{
    "id": 10,
    "question": "Based on an employee's work schedule, the planned working time is from 09:00 AM to 05:00 PM (9 hours). On the timesheet, the employee enters the actual start and end time as 09:00 AM and 06:00 PM. What will be the hours in Value 1 and Value 2 of the below rule?Note:Time Type Group A in the Input Time Type Group is the input hours from 09:00 AM to 06:00 PM.No previous and next rules are considered in this scenario.No other additional scenarios that may alter the working time are considered in this rule (for example a break or a holiday).",
    "options": {
      "A": "Value 1 = 1 and Value 2 = 10",
      "B": "Value 1 = 9 and Value 2 = 1",
      "C": "Value 1 = 10 and Value 2 = 1",
      "D": "Value 1 = 1 and Value 2 = 9"
    },
    "correct": [
      "B"
    ],
    "explanation": ""
  },
{
    "id": 11,
    "question": "In the Clock In Clock Out application, which of the following sequences of Time Event Types result in a pairing of Time Events?Note: There are 2 correct answers to this question.",
    "options": {
      "A": "STOP following a START",
      "B": "STOP following a STOP",
      "C": "START following a STOP",
      "D": "START following a START"
    },
    "correct": [
      "A","D"
    ],
    "explanation": ""
  },
{
    "id": 12,
    "question": "You are using Clock In Clock Out Group in Job Info.What is the correct combination that you are allowed to use?",
    "options": {
      "A": "Time Recording Variant: Clock Times Time Record profile with Time Recording Variant set to Negative",
      "B": "Time Recording Variant: Duration Time Record profile with Time Recording Variant set to Positive",
      "C": "Time Recording Variant: Clock Times Time Record profile with Time Recording Variant set to Positive",
      "D": "Time Recording Variant: Duration Time Record profile with Time Recording Variant set to Negative"
    },
    "correct": [
      "C"
    ],
    "explanation": ""
  },
{
    "id": 13,
    "question": "Which of the following objects can you use to define the type of Time Management data that is replicated to SAP SuccessFactors Employee Central Payroll?",
    "options": {
      "A": "Data Replication Monitor Configuration",
      "B": "Data Replication Proxy",
      "C": "Replication Target System",
      "D": "Data Replication Configuration"
    },
    "correct": [
      "B"
    ],
    "explanation": ""
  },
{
    "id": 14,
    "question": "Which types of models are available to set up a work schedule?Note There are 3 correct answers to this question.",
    "options": {
      "A": "Clock Time",
      "B": "Duration",
      "C": "Period",
      "D": "Schedule",
      "E": "Simple"
    },
    "correct": [
      "C","D","E"
    ],
    "explanation": ""
  },
{
    "id": 15,
    "question": "Which of the following can lead to automatic absence recalculation?Note There are 3 correct answers to this question",
    "options": {
      "A": "Changes to the Work Schedule in Job Information",
      "B": "Changes to the Holiday Calendar in Job Information",
      "C": "Changes in the Work Schedule object",
      "D": "Changes in the Temporary Time Information object",
      "E": "Changes in the Holiday Calendar object"
    },
    "correct": [
      "A","B","D"
    ],
    "explanation": ""
  },
{
    "id": 16,
    "question": "Employees in your company can get their Time Account balances paid out. You replicate the Time Account with its related information. As such, Time Account payouts are replicated to infotype 0416.What do you need to keep in mind?",
    "options": {
      "A": "You need to avoid double payment because payouts are also replicated to infotype 0015 in the form of spot bonuses.",
      "B": "You need to avoid double payment because payouts are also replicated to infotype 0015 in the form of time valuation results.",
      "C": "You need to avoid double payment because payouts are also replicated to infotype 2010 in the form of spot bonuses.",
      "D": "You need to avoid double payment because payouts are also replicated to infotype 2010 in the form of time valuation results."
    },
    "correct": [
      "A"
    ],
    "explanation": ""
  },
{
    "id": 17,
    "question": "What is a flextime bandwidth?",
    "options": {
      "A": "Defines the time frame within which employees must be present at work.",
      "B": "Defines the time frame within which employees are planned to work.",
      "C": "Defines the time frame within which employees can record working time.",
      "D": "Defines the time frame within which employees can record working time spanning midnight."
    },
    "correct": [
      "C"
    ],
    "explanation": ""
  },
{
    "id": 18,
    "question": "You want to migrate Time Account balances via import. The following is an extract from your import file What is wrong with the file?",
    "options": {
      "A": "You should NOT import multiple postings to the same Time Account.",
      "B": "You should NOT use Manual Adjustment as Posting Type in the import of Time Account balances.",
      "C": "You should NOT import multiple postings on the same Posting Date.",
      "D": "You should NOT use Employee Time as Posting Type in the import of Time Account balances."
    },
    "correct": [
      "C"
    ],
    "explanation": ""
  },
{
    "id": 19,
    "question": "Which of the following are Absence Time Types? There are 3 correct answers to this question.",
    "options": {
      "A": "Vacation",
      "B": "Sickness",
      "C": "Overtime",
      "D": "Home Office",
      "E": "Jury Duty"
    },
    "correct": [
      "A","B","E"
    ],
    "explanation": ""
  },
{
    "id": 20,
    "question": "You have configured the Time Types and Time Profiles. You want to assign eligible leave types to your group of employees. How do you assign available Time Types?",
    "options": {
      "A": "First make an import of Time Profile-Available Time Type, then make an import of Time Profile.",
      "B": "First make an import of Time Profile, then make an import of Time Profile-Available Time Type.",
      "C": "Only make an import of Time Profile-Available Time Type.",
      "D": "Only make an import of Time Profile."
    },
    "correct": [
      "C"
    ],
    "explanation": ""
  },
{
    "id": 21,
    "question": "How is a Night Shift Bandwidth used in a Work Schedule Day Model?",
    "options": {
      "A": "It can be used only if the Cross Midnight Allowed is set to Yes.",
      "B": "It can be used if Cross Midnight Allowed is set to No.",
      "C": "It can be used if the Time Recording Variant is Clock Times.",
      "D": "It can be used if the Time Recording Variant is Duration."
    },
    "correct": [
      "A","C"
    ],
    "explanation": ""
  },
{
    "id": 22,
    "question": "Which field in the Time Account Type should you configure to get accruals in the hire accrual period?",
    "options": {
      "A": "Hire Rule",
      "B": "Accrual Transfer Rule",
      "C": "Termination Rule",
      "D": "Accrual Rule"
    },
    "correct": [
      "A"
    ],
    "explanation": ""
  },
{
    "id": 23,
    "question": "What does Night Shift Bandwidth define in a Work Schedule?",
    "options": {
      "A": "It defines the latest possible start time and earliest possible end time outside the planned working time of an employee.",
      "B": "It defines the latest possible start time and earliest possible end time within the planned working time of an employee.",
      "C": "It defines the earliest possible start time and latest possible end time within the planned working time of an employee.",
      "D": "It defines the earliest possible start time and latest possible end time outside the planned working time of an employee."
    },
    "correct": [
      "D"
    ],
    "explanation": ""
  },
{
    "id": 24,
    "question": "What Classification do you use in a Time Type configuration that allows the Time Type to be used in a Time Off?",
    "options": {
      "A": "Absence",
      "B": "Break",
      "C": "Attendance",
      "D": "Overtime"
    },
    "correct": [
      "A"
    ],
    "explanation": ""
  },
{
    "id": 25,
    "question": "What Time Type Group configuration allows you to replicate time valuation results to SAP SuccessFactors Employee Central Payroll/SAP ERP HCM Payroll?",
    "options": {
      "A": "Only Working Time from Time Category with Time Pay Type set to Yes is replicated.",
      "B": "Only Calculated Time from Time Category with Time Pay Type set to Yes is replicated.",
      "C": "Any Time Category except Counted Events with Time Pay Type set to Yes is replicated.",
      "D": "Any Time Category with Time Pay Type set to Yes is replicated."
    },
    "correct": [
      "D"
    ],
    "explanation": ""
  },
{
    "id": 26,
    "question": "What are some characteristics of flextime?",
    "options": {
      "A": "Employees can choose when they start and finish work.",
      "B": "Employees can be absent from work without notice.",
      "C": "Employees need to work a certain number of hours.",
      "D": "Employees can flexibly switch between full-time and part-time work."
    },
    "correct": [
      "A","C"
    ],
    "explanation": ""
  },
{
    "id": 27,
    "question": "Which time off report displays the earned, taken, and planned balances?",
    "options": {
      "A": "Employee Time Overview",
      "B": "Time Account Snapshot",
      "C": "Time Account Overview",
      "D": "Account Frequency and Duration"
    },
    "correct": [
      "B"
    ],
    "explanation": ""
  },
{
    "id": 28,
    "question": "What are the eligible classifications in a Time Type configuration that allow a Time Type to be used in a Time Sheet?Note: There are 3 correct answers to this question.",
    "options": {
      "A": "Planned Working Time",
      "B": "Attendance",
      "C": "On Call",
      "D": "Extra",
      "E": "Overtime"
    },
    "correct": [
      "B","C","D"
    ],
    "explanation": ""
  },
{
    "id": 29,
    "question": "In a scenario where the current day is a public holiday that falls on a working day with 8 planned hours, an employee works 10 hours. What will be the hours in Value 1 and Value 2 of the below rule?Note:No previous and next day rules are considered in this scenario.Time Type Group A in Input Time Type Group of below rule holds the 10 hours entered by the employee.Time Record filter is Public Holiday, which is set to FULL in Holiday Class filter for Current Day field.",
    "options": {
      "A": "Value 1 = 0 and Value 2 = 10",
      "B": "Value 1 = 8 and Value 2 = 2",
      "C": "Value 1 = 10 and Value 2 = 0",
      "D": "Value 1 = 2 and Value 2 = 8"
    },
    "correct": [
      "C"
    ],
    "explanation": ""
  },
{
    "id": 30,
    "question": "Which activities are allowed in an SAP SuccessFactors Payroll Time Sheet?Note: There are 3 correct answers to this question.",
    "options": {
      "A": "Manage payout of Time Account.",
      "B": "Change the Planned Working Time",
      "C": "Record On-Call times.",
      "D": "Make changes to approved timesheets.",
      "E": "Convert recorded overtime into Time-Off in Lieu"
    },
    "correct": [
      "C","D","E"
    ],
    "explanation": ""
  },
{
    "id": 31,
    "question": "What are some characteristics of Leave of Absence?Note: There are 3 correct answers to this question.",
    "options": {
      "A": "Leave of Absence can deduct balances from Time Accounts.",
      "B": "Leave of Absence can alter the employee's status in Job Information.",
      "C": "Leave of Absence can be displayed based on calendar days.",
      "D": "Leave of Absence can be requested as a half day.",
      "E": "Leave of Absence can be displayed based on work schedule days."
    },
    "correct": [
      "B","C","E"
    ],
    "explanation": ""
  },
{
    "id": 32,
    "question": "Replication of SAP SuccessFactors Time Management data is possible for which of the following infotypes in SAP SuccessFactors Employee Central Payroll?Note: There are 2 correct answers to this question.",
    "options": {
      "A": "Infotype 2010",
      "B": "Infotype 2002",
      "C": "Infotype 2005",
      "D": "Infotype 2003"
    },
    "correct": [
      "A","D"
    ],
    "explanation": ""
  },
{
    "id": 33,
    "question": "Where in the Employee Time object definition should you assign the Time Off workflow trigger rule?",
    "options": {
      "A": "Validate Rule",
      "B": "Save Rule",
      "C": "Post Save Rule",
      "D": "Initialize Rule"
    },
    "correct": [
      "B"
    ],
    "explanation": ""
  },
{
    "id": 34,
    "question": "What can you achieve with Period-End Processing?Note: There are 3 correct answers to this question.",
    "options": {
      "A": "Move the time account balance to the following time account.",
      "B": "Create a new time account",
      "C": "Close the time account.",
      "D": "Set the time account balance to zero.",
      "E": "Make an accrual posting."
    },
    "correct": [
      "A","C","D"
    ],
    "explanation": ""
  }
];