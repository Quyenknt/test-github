const courseList = document.getElementById("courseList");

function renderCourses(data) {

    if (!courseList) return;

    courseList.innerHTML = "";

    data.forEach(course => {

        courseList.innerHTML += `

        <div class="col-md-3 mb-4">

            <div class="card h-100">

                <img
                src="${course.image}"
                class="card-img-top">

                <div class="card-body">

                    <h5>${course.title}</h5>

                    <p>${course.description}</p>

                    <span class="badge bg-primary">
                        ${course.category}
                    </span>

                    <span class="badge bg-success">
                        ${course.level}
                    </span>

                </div>

                <div class="card-footer">

                    <button
                    class="btn btn-info btn-sm"
                    onclick="showDetail(${course.id})">

                    Chi tiết

                    </button>

                    <a
                    href="register.html"
                    class="btn btn-primary btn-sm">

                    Đăng ký

                    </a>

                </div>

            </div>

        </div>

        `;
    });

}

renderCourses(courses);


// SEARCH

const searchInput =
document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", filterData);

}


// FILTER

const categoryFilter =
document.getElementById("categoryFilter");

if (categoryFilter) {

    categoryFilter.addEventListener("change", filterData);

}

const levelFilter =
document.getElementById("levelFilter");

if (levelFilter) {

    levelFilter.addEventListener("change", filterData);

}


function filterData() {

    let keyword =
        document.getElementById("searchInput").value
        .toLowerCase();

    let category =
        document.getElementById("categoryFilter").value;

    let level =
        document.getElementById("levelFilter").value;


    let result = courses.filter(course => {

        let matchName =
            course.title.toLowerCase()
            .includes(keyword);

        let matchCategory =
            category === "" ||
            course.category === category;

        let matchLevel =
            level === "" ||
            course.level === level;

        return matchName &&
            matchCategory &&
            matchLevel;

    });

    renderCourses(result);

}


// RESET

function resetFilter() {

    document.getElementById("searchInput").value = "";

    document.getElementById("categoryFilter").value = "";

    document.getElementById("levelFilter").value = "";

    renderCourses(courses);

}


// MODAL

function showDetail(id) {

    let course =
        courses.find(item => item.id === id);

    document.getElementById("modalTitle")
        .innerText = course.title;

    document.getElementById("modalImage")
        .src = course.image;

    document.getElementById("modalDetail")
        .innerText = course.detail;

    document.getElementById("modalCategory")
        .innerText = course.category;

    document.getElementById("modalLevel")
        .innerText = course.level;

    document.getElementById("modalDate")
        .innerText = course.date;


    let modal =
        new bootstrap.Modal(
            document.getElementById("courseModal")
        );

    modal.show();

}