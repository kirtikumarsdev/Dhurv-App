// interviewQuestions.js
// Interview questions and simple answers, grouped by category.
// Every question needs a unique id because bookmarks are saved using that id.

export const interviewCategories = [
  {
    key: 'hr',
    title: 'HR Interview Questions',
    icon: '🤝',
    description: 'Common questions about you, your goals and your behaviour.',
    questions: [
      {
        id: 'hr-1',
        question: 'Tell me about yourself.',
        answer:
          'Give a short summary in this order: who you are (name, degree, college), your main skills or projects, and why you are interested in this role. Keep it to about one minute and do not repeat your whole resume.',
      },
      {
        id: 'hr-2',
        question: 'What are your strengths?',
        answer:
          'Pick two or three strengths that match the job, such as quick learning, teamwork or problem solving. Back each one with a small real example, for example a college project where you used that strength.',
      },
      {
        id: 'hr-3',
        question: 'What are your weaknesses?',
        answer:
          'Choose a real but harmless weakness (for example, hesitating to speak in large groups) and explain what you are doing to improve it. Never say "I have no weakness".',
      },
      {
        id: 'hr-4',
        question: 'Why should we hire you?',
        answer:
          'Connect your skills to what the company needs. Mention your technical skills, your willingness to learn and one project or achievement that proves it. Be confident, not boastful.',
      },
      {
        id: 'hr-5',
        question: 'Where do you see yourself in five years?',
        answer:
          'Show that you want to grow. A good answer is: "I want to build strong skills, take more responsibility and become a valuable member of the team." Avoid saying you plan to leave soon.',
      },
      {
        id: 'hr-6',
        question: 'Why do you want to work for our company?',
        answer:
          'Research the company before the interview. Mention its products, values or work culture that you like, and explain how your skills can help it. A generic answer sounds weak.',
      },
      {
        id: 'hr-7',
        question: 'How do you handle pressure or tight deadlines?',
        answer:
          'Explain that you plan your work, break big tasks into small steps, and prioritise the important ones. Add a short example, such as finishing a project before a college submission date.',
      },
      {
        id: 'hr-8',
        question: 'Describe a conflict in a team and how you handled it.',
        answer:
          'Use the STAR method: Situation, Task, Action, Result. Describe a simple disagreement, say how you listened to the other person, found a common solution and what good result came out of it.',
      },
      {
        id: 'hr-9',
        question: 'What is your biggest achievement?',
        answer:
          'Pick one achievement that you are proud of, such as a project, a competition or a certification. Explain what you did, what difficulties you faced and what you learned.',
      },
      {
        id: 'hr-10',
        question: 'Do you have any questions for us?',
        answer:
          'Always ask one or two thoughtful questions, for example: "What does a typical day look like for this role?" or "What training will freshers receive?" Saying "no questions" can look like low interest.',
      },
    ],
  },
  {
    key: 'technical',
    title: 'Technical Interview Questions',
    icon: '💻',
    description: 'Core computer science concepts every fresher should know.',
    questions: [
      {
        id: 'tech-1',
        question: 'What is Object-Oriented Programming (OOP)?',
        answer:
          'OOP is a way of writing programs using objects, which combine data and the functions that work on that data. Its four main ideas are Encapsulation, Abstraction, Inheritance and Polymorphism.',
      },
      {
        id: 'tech-2',
        question: 'What is the difference between an array and a linked list?',
        answer:
          'An array stores items next to each other in memory and gives fast access by index, but its size is fixed. A linked list stores items as nodes connected by links, so it is easy to insert or delete items, but you must walk through the list to reach an item.',
      },
      {
        id: 'tech-3',
        question: 'What is the difference between a stack and a queue?',
        answer:
          'A stack follows LIFO (Last In, First Out), like a pile of plates: the last item added is the first removed. A queue follows FIFO (First In, First Out), like a line at a ticket counter: the first item added is the first removed.',
      },
      {
        id: 'tech-4',
        question: 'What is the difference between a primary key and a foreign key?',
        answer:
          'A primary key uniquely identifies each row in a table and cannot be empty or repeated. A foreign key is a column in one table that points to the primary key of another table, creating a link between them.',
      },
      {
        id: 'tech-5',
        question: 'What is normalization in a database?',
        answer:
          'Normalization is organising a database into well-structured tables to reduce repeated data and avoid update problems. Data is split into smaller related tables that are connected using keys.',
      },
      {
        id: 'tech-6',
        question: 'What is the difference between a process and a thread?',
        answer:
          'A process is a running program with its own memory. A thread is a smaller unit of work inside a process, and all threads of the same process share that process\'s memory. Threads are lighter and faster to create than processes.',
      },
      {
        id: 'tech-7',
        question: 'What is time complexity (Big O notation)?',
        answer:
          'Time complexity describes how the running time of an algorithm grows as the input size grows. For example, O(1) is constant time, O(n) grows in line with the input, and O(n²) grows much faster. Lower is generally better.',
      },
      {
        id: 'tech-8',
        question: 'What is an operating system?',
        answer:
          'An operating system is software that manages the computer hardware and lets other programs run. It handles memory, files, processes and devices. Examples are Windows, Linux, macOS and Android.',
      },
      {
        id: 'tech-9',
        question: 'What is a REST API?',
        answer:
          'A REST API lets two programs talk to each other over the internet using HTTP. The client sends requests such as GET (read), POST (create), PUT (update) and DELETE (remove) to a URL, and the server sends back data, usually in JSON format.',
      },
      {
        id: 'tech-10',
        question: 'What is the difference between HTTP and HTTPS?',
        answer:
          'HTTP sends data as plain text, so it can be read by others on the network. HTTPS adds encryption (using TLS/SSL), so the data is protected and the website identity can be verified.',
      },
    ],
  },
  {
    key: 'programming',
    title: 'Basic Programming Questions',
    icon: '⌨️',
    description: 'Beginner programming concepts and common coding logic.',
    questions: [
      {
        id: 'prog-1',
        question: 'What is a variable?',
        answer:
          'A variable is a named place in memory that stores a value, such as a number or text. The value can change while the program runs. Example: let age = 20;',
      },
      {
        id: 'prog-2',
        question: 'What are data types?',
        answer:
          'A data type tells the program what kind of value a variable holds. Common types are integer (whole numbers), float (decimal numbers), string (text), boolean (true or false) and array (a list of values).',
      },
      {
        id: 'prog-3',
        question: 'What is the difference between a for loop and a while loop?',
        answer:
          'A for loop is used when you know how many times to repeat, because the start, condition and step are written together. A while loop repeats as long as a condition stays true, so it suits cases where the number of repeats is not known in advance.',
      },
      {
        id: 'prog-4',
        question: 'What is a function?',
        answer:
          'A function is a reusable block of code that does one job. You write it once and call it whenever needed. It can take inputs (parameters) and can give back a result (return value). This avoids repeating code.',
      },
      {
        id: 'prog-5',
        question: 'What is an array?',
        answer:
          'An array is a collection that stores multiple values in one variable. Each value has a position called an index, which usually starts from 0. Example: let marks = [80, 90, 75]; marks[0] is 80.',
      },
      {
        id: 'prog-6',
        question: 'What is recursion?',
        answer:
          'Recursion is when a function calls itself to solve a smaller version of the same problem. It must have a base case that stops the calls, otherwise it runs forever. A classic example is calculating a factorial.',
      },
      {
        id: 'prog-7',
        question: 'What is the difference between a compiled and an interpreted language?',
        answer:
          'A compiled language (like C or C++) is translated into machine code before running, so it usually runs faster. An interpreted language (like Python or JavaScript) is read and executed line by line at run time, which makes it easier to test quickly.',
      },
      {
        id: 'prog-8',
        question: 'How do you reverse a string?',
        answer:
          'Start from the last character and move towards the first, adding each character to a new string. In JavaScript you can also write: text.split("").reverse().join(""). In an interview, be ready to explain the loop approach too.',
      },
      {
        id: 'prog-9',
        question: 'How do you check whether a number is prime?',
        answer:
          'A prime number is greater than 1 and divisible only by 1 and itself. Check the numbers from 2 up to the square root of the number. If any of them divides it evenly, the number is not prime.',
      },
      {
        id: 'prog-10',
        question: 'What is a bug and how do you debug a program?',
        answer:
          'A bug is a mistake in the code that causes wrong or unexpected behaviour. To debug: read the error message, find the line that causes it, print values with console.log to see what is happening, test small parts separately and fix one thing at a time.',
      },
    ],
  },
];

// Returns every interview question in one list, each with its category title.
// The Bookmarks screen uses this to find saved questions.
export function getAllInterviewQuestions() {
  return interviewCategories.flatMap((category) =>
    category.questions.map((question) => ({
      ...question,
      categoryTitle: category.title,
    }))
  );
}
