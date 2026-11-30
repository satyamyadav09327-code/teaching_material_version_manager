/*
            This array stores all material records.
            Each record is an object.
        */
        var materials = [
            {
                course: "Web Technologies",
                title: "HTML Notes",
                version: "1.0",
                file: "html-notes.pdf",
                access: "Students",
                note: "Basic HTML elements",
                status: "Active"
            },
            {
                course: "Web Technologies",
                title: "HTML Notes",
                version: "0.5",
                file: "old-html-notes.pdf",
                access: "Everyone",
                note: "First version",
                status: "Archived"
            },
            {
                course: "Database Systems",
                title: "SQL Questions",
                version: "1.0",
                file: "sql-questions.pdf",
                access: "Faculty Only",
                note: "Basic SQL questions",
                status: "Active"
            }
        ];

        /*
            This function displays all material records
            inside the table.
        */
        function showMaterials() {
            var table = document.getElementById("materialTable");
            var searchText = document
                .getElementById("search")
                .value
                .toLowerCase();

            table.innerHTML = "";

            var recordFound = false;

            for (var i = 0; i < materials.length; i++) {
                var material = materials[i];

                var courseText = material.course.toLowerCase();
                var titleText = material.title.toLowerCase();

                var courseMatches =
                    courseText.indexOf(searchText) !== -1;

                var titleMatches =
                    titleText.indexOf(searchText) !== -1;

                if (courseMatches || titleMatches) {
                    recordFound = true;

                    var statusClass = material.status.toLowerCase();

                    var row =
                        "<tr>" +
                        "<td>" + material.course + "</td>" +
                        "<td>" + material.title + "</td>" +
                        "<td>" + material.version + "</td>" +
                        "<td>" + material.file + "</td>" +
                        "<td>" + material.access + "</td>" +
                        "<td>" + material.note + "</td>" +
                        "<td class='" + statusClass + "'>" +
                        material.status +
                        "</td>" +
                        "<td>" +
                        "<button class='small-button' " +
                        "onclick='makeActive(" + i + ")'>" +
                        "Make Active</button>" +
                        "<br>" +
                        "<button class='small-button archive-button' " +
                        "onclick='changeArchive(" + i + ")'>" +
                        "Archive/Restore</button>" +
                        "</td>" +
                        "</tr>";

                    table.innerHTML = table.innerHTML + row;
                }
            }

            if (recordFound === false) {
                table.innerHTML =
                    "<tr>" +
                    "<td colspan='8'>No material found.</td>" +
                    "</tr>";
            }
        }

        /*
            This function makes one version active.
            Other versions of the same material become old.
        */
        function makeActive(index) {
            var selectedMaterial = materials[index];

            for (var i = 0; i < materials.length; i++) {
                var sameCourse =
                    materials[i].course === selectedMaterial.course;

                var sameTitle =
                    materials[i].title === selectedMaterial.title;

                if (sameCourse && sameTitle) {
                    if (materials[i].status !== "Archived") {
                        materials[i].status = "Old";
                    }
                }
            }

            selectedMaterial.status = "Active";

            showMaterials();
        }

        /*
            This function archives or restores a version.
        */
        function changeArchive(index) {
            if (materials[index].status === "Archived") {
                materials[index].status = "Old";
            } else {
                materials[index].status = "Archived";
            }

            showMaterials();
        }

        /*
            This function adds a new material version.
        */
        document
            .getElementById("materialForm")
            .addEventListener("submit", function(event) {
                event.preventDefault();

                var course = document.getElementById("course").value;
                var title = document.getElementById("title").value;
                var version = document.getElementById("version").value;
                var fileInput = document.getElementById("file");
                var access = document.getElementById("access").value;
                var note = document.getElementById("note").value;

                var fileName = "No file selected";

                if (fileInput.files.length > 0) {
                    fileName = fileInput.files[0].name;
                }

                /*
                    New versions are active by default.
                    Older versions of the same material become old.
                */
                for (var i = 0; i < materials.length; i++) {
                    var sameCourse =
                        materials[i].course === course;

                    var sameTitle =
                        materials[i].title === title;

                    if (sameCourse && sameTitle) {
                        if (materials[i].status !== "Archived") {
                            materials[i].status = "Old";
                        }
                    }
                }

                var newMaterial = {
                    course: course,
                    title: title,
                    version: version,
                    file: fileName,
                    access: access,
                    note: note,
                    status: "Active"
                };

                materials.push(newMaterial);

                showMaterials();

                document.getElementById("message").innerHTML =
                    "New version saved successfully.";

                document.getElementById("materialForm").reset();
            });

        /*
            This function displays the initial table.
        */
        showMaterials();
