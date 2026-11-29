
 //Funktio koostaa tiedon, kuinka moni tehtävistä on
//Not started
//In progress ja
//Done tilassa
//Tieto palautetaan sitä kutsuneelle taholle

function showSummary() {
    
    let notStarted = 0;
    let inProgress = 0;
    let done = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].status == "Not Started") {
            notStarted++;
        }
        else if (tasks[i].status == "In Progress") {
            inProgress++;
        }
        else if (tasks[i].status == "Done") {
            done++;
        }
    }

    let notStartedPercent = notStarted / tasks.length * 100;
    let donePercent = done / tasks.length * 100;

    let message = "Mukavasti menee";

    if (notStartedPercent > 50) {
        message = "Sinulla on liikaa tekemättömiä tehtäviä";
    }
    else if (donePercent > 80) {
        message = "Olet ollut ahkera";
    }

    document.getElementById("reportArea").innerHTML =
        "Not Started: " + notStarted + "<br>" +
        "In Progress: " + inProgress + "<br>" +
        "Done: " + done + "<br><br>" +
        message;
}
