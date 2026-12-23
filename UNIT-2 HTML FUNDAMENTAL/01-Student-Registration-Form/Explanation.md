# Student Registration Form – HTML Project

## 1. Introduction

The Student Registration Form is a basic HTML-based web development project created for Rungta International Skills University.

The main purpose of this project is to create a simple student registration portal where students can view college information, explore available engineering courses and fill out a registration form by providing their personal, contact and academic details.

This project is developed using **HTML5 only**, without CSS or JavaScript. It focuses on understanding the basic structure of an HTML document and implementing different HTML elements.

### Objectives

- To understand the basic structure of an HTML5 document.
- To learn the use of HTML tags and attributes.
- To implement semantic HTML elements.
- To create forms using different input types.
- To understand hyperlinks and internal navigation.
- To display information using ordered and unordered lists.
- To organize information using HTML tables.
- To understand the practical application of HTML in web development.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creating the structure of the webpage |
| VS Code | Writing and editing HTML code |
| Web Browser | Running and viewing the webpage |
| GitHub | Storing and sharing the project |

**Note:** This project does not use CSS for styling or JavaScript for functionality. All elements are implemented using basic HTML.

---

## 3. Explanation of HTML Code

### 3.1 HTML Document Structure

Every HTML document follows a standard structure. The beginning of this project contains the following code:

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Registration Form</title>
</head>

<body>
```

**Explanation:**

- `<!DOCTYPE html>`: Declares that the document uses HTML5. It helps the browser interpret the webpage correctly.
- `<html lang="en">`: This is the root element of the HTML document. The `lang` attribute specifies that the language of the webpage is English.
- `<head>`: Contains information about the webpage that is not directly displayed in the main browser content.
- `<meta charset="UTF-8">`: Defines the character encoding. It allows the browser to display different characters and symbols correctly.
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">`: Helps the webpage adjust its width according to the device screen.
- `<title>`: Defines the title displayed on the browser tab.
- `<body>`: Contains all the visible content of the webpage.

The closing `</body>` and `</html>` tags are used at the end of the document.

### 3.2 Header Section

```html
<header>
    <h1>Rungta International Skills University</h1>
    <h2>Student Registration Portal</h2>
    <p>Welcome to our college registration page.</p>
</header>
```

**Explanation:**

The `<header>` element represents the introductory section of the webpage.

It contains:

- `<h1>`: Displays the main heading of the webpage.
- `<h2>`: Displays the secondary heading.
- `<p>`: Defines a paragraph containing a welcome message.

The `<header>` tag is a semantic HTML element because it describes the purpose of its content.

### 3.3 Horizontal Line – `<hr>`

```html
<hr>
```

The `<hr>` tag creates a horizontal line that separates different sections of the webpage.

It is used throughout this project to visually distinguish the header, navigation, main content and footer sections.

It is a void element, meaning it does not require a closing tag.

### 3.4 Navigation Section

```html
<nav>
    <a href="#about">About Us</a> |
    <a href="#registration">Registration Form</a> |
    <a href="#courses">Courses</a> |
    <a href="#contact">Contact Us</a>
</nav>
```

**Explanation:**

The `<nav>` element defines a navigation section containing important links.

The `<a>` tag is called the anchor tag. It is used to create hyperlinks.

The `href` attribute specifies the destination of a hyperlink.

In this project, internal navigation is implemented using section IDs.

For example:

```html
<a href="#registration">Registration Form</a>
```

This link takes the user to the HTML element having:

```html
<section id="registration">
```

Similarly:

- `#about` navigates to the About Us section.
- `#registration` navigates to the Registration Form.
- `#courses` navigates to the Courses section.
- `#contact` navigates to the Contact Us section.

The `|` symbol is used as a simple text separator between navigation links.

### 3.5 Main Content Section

```html
<main>
    <!-- Different sections of the webpage -->
</main>
```

The `<main>` element contains the primary content of the webpage.

It includes:

1. About Our College
2. Student Registration Form
3. Available Courses
4. Useful Educational Links

The `<main>` tag is a semantic element that helps browsers and assistive technologies identify the main content of a webpage.

### 3.6 About Our College Section

```html
<section id="about">
    <h2>About Our College</h2>

    <article>
        <p>
            Rungta International Skills University is an educational institution
            that provides technical and professional education.
            Our aim is to develop skilled and knowledgeable students.
        </p>
    </article>
</section>
```

**Explanation:**

- `<section>`: Groups related content into a separate section.
- `id="about"`: Assigns a unique identifier to the section for internal navigation.
- `<h2>`: Defines the section heading.
- `<article>`: Represents independent or self-contained content.
- `<p>`: Displays the college introduction as a paragraph.

The `<section>` and `<article>` tags are examples of semantic HTML elements.

### 3.7 Unordered List – Facilities Available

```html
<ul>
    <li>Computer Labs</li>
    <li>Library</li>
    <li>Sports Facilities</li>
    <li>Wi-Fi Campus</li>
</ul>
```

**Explanation:**

An unordered list is created using the `<ul>` tag.

It displays items using bullet points.

- `<ul>`: Defines an unordered list.
- `<li>`: Defines an individual list item.

In this project, the unordered list displays the facilities available at the university.

### 3.8 Ordered List – Admission Process

```html
<ol>
    <li>Fill out the registration form.</li>
    <li>Submit the required details.</li>
    <li>Verify your documents.</li>
    <li>Complete the admission process.</li>
</ol>
```

**Explanation:**

The `<ol>` tag creates an ordered or numbered list.

Each item is written using the `<li>` tag.

Unlike an unordered list, an ordered list displays items in a sequence.

Here, it is used to explain the steps involved in the admission process.

---

## 4. Student Registration Form

This is the most important section of the project.

It demonstrates how HTML forms are used to collect information from users.

### 4.1 Form Element

```html
<form action="#" method="post">
```

**Explanation:**

The `<form>` tag defines an HTML form.

It contains different input fields through which students can enter their information.

It uses two important attributes:

- `action="#"`: Specifies the destination where form data should be submitted. Here, `#` is a placeholder and does not connect the form to a working server.
- `method="post"`: Specifies the HTTP POST method for submitting form data.

The POST method sends form data in the request body rather than appending it to the URL.

**Important:** This project only demonstrates the front-end structure of a registration form. It does not store student information in a database or send it to a real registration server.

### 4.2 Fieldset and Legend

```html
<fieldset>
    <legend>Personal Details</legend>
</fieldset>
```

**Explanation:**

- `<fieldset>`: Groups related form elements together.
- `<legend>`: Provides a heading or title for the group.

In this project, fieldsets are used to organize information into different categories, making the form easier to understand.

The form contains the following groups:

1. Personal Details
2. Contact Details
3. Academic Details
4. Interests and Hobbies
5. Declaration

### 4.3 Label Element

```html
<label for="name">Full Name:</label>
<input type="text" id="name" name="name"
       placeholder="Enter your full name" required>
```

**Explanation:**

The `<label>` tag defines a descriptive name for an input field.

The `for` attribute connects the label to the input element through its `id`.

For example:

- `for="name"` in the label.
- `id="name"` in the input.

Both values match, so clicking the label focuses the corresponding input field.

### 4.4 Text Input

```html
<input type="text" id="name" name="name"
       placeholder="Enter your full name" required>
```

**Explanation of attributes:**

- `type="text"`: Creates a single-line text input field.
- `id="name"`: Provides a unique identifier.
- `name="name"`: Defines the name of the field used when submitting form data.
- `placeholder`: Displays a temporary hint inside the empty field.
- `required`: Makes the field compulsory before submission.

### 4.5 Date Input

```html
<label for="dob">Date of Birth:</label>
<input type="date" id="dob" name="dob" required>
```

The `type="date"` attribute creates a date picker.

It allows students to select their date of birth using the browser's date selection interface.

The `required` attribute ensures that a date must be selected before submitting the form.

### 4.6 Radio Buttons

```html
<label>Gender:</label>

<input type="radio" id="male" name="gender" value="Male">
<label for="male">Male</label>

<input type="radio" id="female" name="gender" value="Female">
<label for="female">Female</label>

<input type="radio" id="other" name="gender" value="Other">
<label for="other">Other</label>
```

**Explanation:**

Radio buttons are created using:

```html
<input type="radio">
```

They allow users to select only one option from a group.

Important attributes:

- `type="radio"`: Creates a radio button.
- `name="gender"`: Groups all three radio buttons together.
- `id`: Uniquely identifies each radio button.
- `value`: Defines the value associated with each option.

All three radio buttons have the same `name` attribute. Therefore, selecting one option automatically deselects the previously selected option.

### 4.7 Contact Details Section

```html
<fieldset>
    <legend>Contact Details</legend>

    <label for="email">Email Address:</label>
    <input type="email" id="email" name="email"
           placeholder="Enter your email" required>

    <br><br>

    <label for="phone">Mobile Number:</label>
    <input type="tel" id="phone" name="phone"
           placeholder="Enter mobile number" required>

    <br><br>

    <label for="address">Address:</label>
    <textarea id="address" name="address"
              rows="4" cols="30"
              placeholder="Enter your address"></textarea>
</fieldset>
```

This section collects the student's contact information.

**Different HTML elements used:**

**1. Email Input**

`type="email"` creates an input field for email addresses.

The browser performs basic email format validation when the form is submitted.

**2. Telephone Input**

`type="tel"` creates a field for entering a telephone number.

It is useful for collecting mobile numbers.

However, it does not automatically verify that the entered number contains exactly ten digits.

**3. Textarea**

The `<textarea>` element creates a multi-line text input area.

Its attributes are:

- `rows="4"`: Specifies the visible number of text rows.
- `cols="30"`: Specifies the approximate visible width.
- `placeholder`: Displays a hint inside the text area.
- `id` and `name`: Identify the field.

It is used to collect the student's residential address.

### 4.8 Academic Details Section

```html
<fieldset>
    <legend>Academic Details</legend>

    <label for="roll">Roll Number:</label>
    <input type="text" id="roll" name="roll">

    <br><br>

    <label for="course">Select Course:</label>
    <select id="course" name="course" required>
        <option value="">--Select Course--</option>
        <option value="CSE">Computer Science Engineering</option>
        <option value="AIML">CSE (AI & ML)</option>
        <option value="ECE">Electronics Engineering</option>
        <option value="ME">Mechanical Engineering</option>
    </select>

    <br><br>

    <label for="year">Academic Year:</label>
    <input type="number" id="year" name="year"
           min="1" max="4">

    <br><br>

    <label for="qualification">Previous Qualification:</label>
    <input type="text" id="qualification"
           name="qualification">
</fieldset>
```

This section collects the academic information of students.

**1. Roll Number**

The `type="text"` input collects the student's roll number.

Text input is suitable because roll numbers may contain letters and numbers.

**2. Select Element**

The `<select>` element creates a dropdown menu.

The `<option>` element defines the available choices.

The student can select one of the following courses:

- Computer Science Engineering
- CSE (AI & ML)
- Electronics Engineering
- Mechanical Engineering

The `value` attribute defines the value associated with each option when form data is submitted.

**3. Number Input**

```html
<input type="number" id="year" name="year"
       min="1" max="4">
```

The `type="number"` attribute creates a numeric input field.

- `min="1"`: Sets the minimum allowed value to 1.
- `max="4"`: Sets the maximum allowed value to 4.

It is used to collect the academic year of the student.

**4. Previous Qualification**

This text input collects information about the student's previous educational qualification.

### 4.9 Interests and Hobbies Section

```html
<fieldset>
    <legend>Interests and Hobbies</legend>

    <input type="checkbox" id="coding" name="interest"
           value="Coding">
    <label for="coding">Coding</label>

    <input type="checkbox" id="sports" name="interest"
           value="Sports">
    <label for="sports">Sports</label>

    <input type="checkbox" id="music" name="interest"
           value="Music">
    <label for="music">Music</label>

    <input type="checkbox" id="reading" name="interest"
           value="Reading">
    <label for="reading">Reading</label>
</fieldset>
```

**Explanation:**

The `<input type="checkbox">` element creates a checkbox.

Checkboxes allow users to select multiple options.

In this project, students can select more than one hobby, such as:

- Coding
- Sports
- Music
- Reading

All checkboxes use the same `name="interest"` attribute because they represent the same category of information.

However, unlike radio buttons, multiple checkboxes can be selected simultaneously.

### 4.10 Declaration Section

```html
<fieldset>
    <legend>Declaration</legend>

    <input type="checkbox" id="declaration"
           name="declaration" required>

    <label for="declaration">
        I declare that all the information provided
        above is correct.
    </label>
</fieldset>
```

This section contains a declaration checkbox.

The student must select this checkbox before submitting the registration form.

The `required` attribute ensures that the declaration is accepted before form submission.

### 4.11 Submit and Reset Buttons

```html
<input type="submit" value="Submit Registration">
<input type="reset" value="Reset Form">
```

**Explanation:**

Two buttons are provided at the end of the form.

**Submit Button:**

- `type="submit"`: Submits the form.
- `value="Submit Registration"`: Defines the text displayed on the button.

When clicked, the browser attempts to submit the form after checking its built-in validation rules.

**Reset Button:**

- `type="reset"`: Resets the form fields to their initial values.

It allows students to clear the entered information and start again.

---

## 5. Available Courses – HTML Table

```html
<section id="courses">
    <h2>Available Courses</h2>

    <table border="1">
        <caption>Engineering Courses</caption>

        <thead>
            <tr>
                <th>Course ID</th>
                <th>Course Name</th>
                <th>Duration</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>101</td>
                <td>Computer Science Engineering</td>
                <td>4 Years</td>
            </tr>

            <tr>
                <td>102</td>
                <td>CSE (AI & ML)</td>
                <td>4 Years</td>
            </tr>

            <tr>
                <td>103</td>
                <td>Electronics Engineering</td>
                <td>4 Years</td>
            </tr>

            <tr>
                <td>104</td>
                <td>Mechanical Engineering</td>
                <td>4 Years</td>
            </tr>
        </tbody>
    </table>
</section>
```

**Explanation:**

The `<table>` element is used to display information in rows and columns.

The table displays the engineering courses offered by the university.

Different table elements are used:

| HTML Tag | Purpose |
|---|---|
| `<table>` | Creates the table |
| `<caption>` | Defines the table title |
| `<thead>` | Groups the heading section |
| `<tbody>` | Groups the main table data |
| `<tr>` | Creates a table row |
| `<th>` | Creates a heading cell |
| `<td>` | Creates a normal data cell |

**Understanding the table:**

1. `<table border="1">` creates a table with a visible border.
2. `<caption>` displays the title Engineering Courses.
3. `<thead>` contains the column headings.
4. `<tr>` creates individual rows.
5. `<th>` defines the headings Course ID, Course Name and Duration.
6. `<tbody>` contains the actual course information.
7. `<td>` defines individual data cells.

The table contains four engineering courses, each having a duration of four years.

---

## 6. Useful Educational Links – Aside Element

```html
<aside>
    <h2>Useful Educational Links</h2>

    <ul>
        <li>
            <a href="https://www.google.com" target="_blank">
                Google
            </a>
        </li>

        <li>
            <a href="https://www.ugc.gov.in" target="_blank">
                UGC
            </a>
        </li>

        <li>
            <a href="https://www.aicte-india.org" target="_blank">
                AICTE
            </a>
        </li>
    </ul>
</aside>
```

**Explanation:**

The `<aside>` element represents additional information related to the main content.

Here, it displays useful educational websites.

The `<ul>` element creates an unordered list, while `<li>` defines each list item.

The `<a>` element creates hyperlinks to external websites.

**Understanding the target attribute:**

`target="_blank"` opens the linked website in a new browser tab.

The links included are:

1. Google
2. University Grants Commission (UGC)
3. All India Council for Technical Education (AICTE)

---

## 7. Footer Section

```html
<footer id="contact">
    <h2>Contact Us</h2>

    <p>Rungta International Skills University</p>
    <p>Bhilai, Chattisgarh</p>

    <p>
        Email:
        <a href="mailto:info@abccollege.com">
            info@Rungtacollege.com
        </a>
    </p>

    <p>
        Phone:
        <a href="tel:+911234567890">
            +91 1234567890
        </a>
    </p>

    <p>
        <small>
            &copy; 2026 Rungta International Skills University.
            All Rights Reserved.
        </small>
    </p>

    <a href="#top">Back to Top</a>
</footer>
```

**Explanation:**

The `<footer>` element defines the bottom section of the webpage.

It usually contains contact details, copyright information and additional links.

The footer contains the following elements:

**1. Contact Information**

The `<p>` tag displays the university name and location.

**2. Email Link**

```html
<a href="mailto:info@abccollege.com">
    info@Rungtacollege.com
</a>
```

The `mailto:` attribute opens the default email application when clicked.

**3. Telephone Link**

```html
<a href="tel:+911234567890">
    +91 1234567890
</a>
```

The `tel:` attribute creates a clickable telephone link. On supported devices, it opens the phone dialer.

**4. Small Element**

The `<small>` element displays text with smaller visual importance.

It is used here for the copyright information.

**5. Copyright Symbol**

`&copy;` is an HTML entity used to display the copyright symbol (©).

**6. Back to Top Link**

```html
<a href="#top">Back to Top</a>
```

This link is intended to take the user back to the top of the webpage.

For this link to work reliably, a matching `id="top"` should be added to the top-level element, such as `<body id="top">`.

---

## 8. Important HTML Concepts Used in This Project

The project demonstrates several concepts covered in Unit II of Web Technology.

### 8.1 HTML Elements

An HTML element generally consists of an opening tag, content and a closing tag.

Example:

```html
<p>This is a paragraph.</p>
```

- `<p>` is the opening tag.
- `This is a paragraph.` is the content.
- `</p>` is the closing tag.

Some HTML elements are void elements and do not need closing tags, such as `<br>`, `<hr>`, `<input>` and `<meta>`.

### 8.2 HTML Attributes

Attributes provide additional information about HTML elements.

Examples from this project:

| Attribute | Purpose |
|---|---|
| `id` | Provides a unique identifier |
| `href` | Specifies the destination of a hyperlink |
| `type` | Defines the type of input |
| `name` | Identifies form data |
| `value` | Defines the value of an input or option |
| `placeholder` | Displays a hint inside an input field |
| `required` | Makes an input compulsory |
| `target` | Specifies where a linked document opens |
| `min` | Defines the minimum allowed value |
| `max` | Defines the maximum allowed value |
| `rows` | Defines the visible number of textarea rows |
| `cols` | Defines the approximate width of a textarea |

### 8.3 Text Elements

The project uses different HTML text elements.

| Tag | Purpose |
|---|---|
| `<h1>` | Main heading |
| `<h2>` | Secondary heading |
| `<h3>` | Subheading |
| `<p>` | Paragraph |
| `<small>` | Smaller text |
| `<br>` | Line break |
| `<hr>` | Horizontal divider |

### 8.4 Semantic HTML

Semantic HTML means using elements that describe the purpose of their content.

The following semantic elements are used in this project:

| Element | Purpose |
|---|---|
| `<header>` | Introductory content |
| `<nav>` | Navigation links |
| `<main>` | Main webpage content |
| `<section>` | Groups related content |
| `<article>` | Self-contained content |
| `<aside>` | Additional related information |
| `<footer>` | Contact and copyright information |

Semantic elements improve code readability and help assistive technologies understand webpage structure.

### 8.5 HTML Lists

Two types of lists are implemented:

- `<ul>` – Unordered list, used for facilities and educational links.
- `<ol>` – Ordered list, used for the admission process.
- `<li>` – Defines each individual list item.

### 8.6 HTML Forms

Forms are used to collect information from users.

Different form elements used in this project include:

- `<form>`
- `<label>`
- `<input>`
- `<textarea>`
- `<select>`
- `<option>`
- `<fieldset>`
- `<legend>`

Different input types include:

| Input Type | Application |
|---|---|
| `text` | Full name and roll number |
| `date` | Date of birth |
| `radio` | Gender selection |
| `email` | Email address |
| `tel` | Mobile number |
| `number` | Academic year |
| `checkbox` | Hobbies and declaration |
| `submit` | Submit registration |
| `reset` | Reset form |

### 8.7 HTML Tables

Tables organize information in rows and columns.

The project uses `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>`.

---

## 9. Working of the Project

The working of this project can be understood through the following steps:

1. When the HTML file is opened in a web browser, the browser reads and interprets the HTML code.
2. The university name and registration portal heading appear at the top.
3. The navigation section provides links to different sections of the webpage.
4. The About Us section displays college information, facilities and admission steps.
5. The registration form allows students to enter personal, contact and academic information.
6. Students can select their hobbies using checkboxes.
7. The declaration checkbox must be selected before submitting the form.
8. The available courses are displayed in a structured table.
9. Educational links provide access to external websites.
10. The footer displays contact information and copyright details.

The webpage uses basic HTML functionality provided by the browser.

---

## 10. Limitations of the Project

Since this project is developed using HTML only, it has some limitations:

1. No CSS is used, so the webpage has only the browser's default appearance.
2. No JavaScript is used for advanced form validation or dynamic functionality.
3. The form is not connected to any database.
4. Student information is not permanently stored.
5. The form's `action="#"` does not submit data to a real server.
6. The mobile number field does not perform exact number-length validation.

These features can be implemented in future versions using CSS, JavaScript and backend technologies.

---

## 11. Conclusion

The Student Registration Form project helped me understand the fundamentals of HTML5 and the practical implementation of different HTML elements.

Through this project, I learned how to create a webpage structure, use semantic elements, create hyperlinks, organize information using lists and tables, and collect user information through HTML forms.

I also gained practical knowledge of different input types and HTML attributes such as `id`, `name`, `value`, `placeholder`, `required` and `href`.

Overall, this project provided a foundation for learning advanced web development technologies such as CSS, JavaScript and backend development.

---

## 12. Learning Outcomes

After completing this project, I gained an understanding of:

- Basic HTML5 document structure.
- HTML elements and attributes.
- Semantic webpage structure.
- Internal and external hyperlinks.
- Ordered and unordered lists.
- HTML form creation and input types.
- Tables and tabular data representation.
- Form validation using HTML attributes.
- The practical use of HTML in web development.

**Project Level:** First-Year B.Tech CSE (AI & ML), First Semester.

**Technology:** HTML5 only.

**Project Type:** Student Registration Form – Basic Front-End Web Development.