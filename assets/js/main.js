// NOTE: ĐOẠN CODE TRONG HÀM RENDERCOURSES PHẢI CÓ THUỘC TÍNH SRC NHƯ DƯỚI ĐÂY
courseList.innerHTML += `
<div class="col-md-3 mb-4">
    <div class="card h-100">
        
        <img src="${course.image}" class="card-img-top" alt="${course.title}">

        <div class="card-body">
            <h5>${course.title}</h5>
            <p>${course.description}</p>
            <span class="badge bg-primary">${course.category}</span>
            <span class="badge bg-success">${course.level}</span>
        </div>
        <div class="card-footer">
            <button class="btn btn-info btn-sm" onclick="showDetail(${course.id})">Chi tiết</button>
            <a href="register.html" class="btn btn-primary btn-sm">Đăng ký</a>
        </div>
    </div>
</div>
`;