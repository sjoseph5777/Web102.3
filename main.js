
$(document).ready(function () {
    // write your code here
    $.getJSON("data.json", function(data) {
        //console.log(data);
        $.each(data, function(index, spot) {// things in html are refferenced by "" and if you want to use a variable you use ''
           // console.log(spot.name);
           $("#spots-table tbody").append(// append means add to the bottom of whatever is selected
            "<tr><td>" + spot.name + "</td><td>" // tr = table row, td = table data
            + spot.description + "</td><td>" 
            + "<button class='locBut' data-location='" + spot.location + "'><a href=\"https://www.google.com/maps?q=" + spot.location + "\"' target='_blank'>" + "Location Here" + "</a></button></td></tr>");
        });
    });
});     
