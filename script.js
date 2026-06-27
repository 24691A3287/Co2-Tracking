// ==========================
// DOM ELEMENTS
// ==========================

const transportMode = document.getElementById("transportMode");
const fuelType = document.getElementById("fuelType");
const distance = document.getElementById("distance");
const mileage = document.getElementById("mileage");

const ecoPoints = document.getElementById("ecoPoints");
const totalCO2 = document.getElementById("totalCO2");
const co2Circle = document.getElementById("co2Circle");

const logHabitBtn = document.getElementById("logHabitBtn");

const challengesSection = document.getElementById("challenges");
const leaderboardSection = document.getElementById("leaderboard");
const historySection = document.getElementById("history");
const couponsSection = document.getElementById("coupons");

const showChallenges = document.getElementById("showChallenges");
const showLeaderboard = document.getElementById("showLeaderboard");
const showHistory = document.getElementById("showHistory");
const showCoupons = document.getElementById("showCoupons");


// ==========================
// DATA
// ==========================

let points = 0;
let savedCO2 = 0;

let history = JSON.parse(
    localStorage.getItem("ecoHistory")
) || [];


// ==========================
// EMISSION FACTORS
// ==========================

const emissionFactors = {

    petrol: 2.31,

    diesel: 2.68,

    electric: 0.5
};


// ==========================
// LOG ECO HABIT
// ==========================

logHabitBtn.addEventListener("click", () => {

    const fuel = fuelType.value;

    const dist = Number(distance.value);

    const mile = Number(mileage.value);

    if (!dist || !mile) {

        alert("Please enter distance and mileage.");

        return;
    }

    const fuelUsed = dist / mile;

    const emission =
        fuelUsed * emissionFactors[fuel];

    const saved =
        Math.max(0, 20 - emission);

    savedCO2 += saved;

    points += Math.floor(saved * 10);


    // Update UI

    ecoPoints.textContent = points;

    totalCO2.textContent =
        savedCO2.toFixed(1) + " KG";


    // Progress Circle

    let percentage =
        Math.min(savedCO2, 100);

    co2Circle.setAttribute(
        "stroke-dasharray",
        `${percentage},100`
    );


    // Save History

    history.unshift({

        mode: transportMode.value,

        fuel,

        distance: dist,

        co2: saved.toFixed(2),

        date:
            new Date()
            .toLocaleDateString()

    });

    localStorage.setItem(
        "ecoHistory",
        JSON.stringify(history)
    );


    alert(
        `🌱 Great Job!\nYou saved ${saved.toFixed(2)} KG CO₂`
    );

});


/* ==========================
   TOGGLE SECTIONS
========================== */

function hideAll() {

    challengesSection.style.display = "none";

    leaderboardSection.style.display = "none";

    historySection.style.display = "none";

    couponsSection.style.display = "none";
}


/* ==========================
   CHALLENGES
========================== */

showChallenges.addEventListener("click", () => {

    hideAll();

    challengesSection.style.display = "block";

    challengesSection.innerHTML = `

        <h2>🏆 Weekly Challenges</h2>

        <br>

        <div class="challenge">

            <div class="challenge-title">

                Walk 20 KM This Week

            </div>

            <div class="challenge-progress">

                Reward: 200 Eco Points

            </div>

        </div>

        <div class="challenge">

            <div class="challenge-title">

                Use Public Transport 5 Times

            </div>

            <div class="challenge-progress">

                Reward: 150 Eco Points

            </div>

        </div>

        <div class="challenge">

            <div class="challenge-title">

                Save 50 KG CO₂

            </div>

            <div class="challenge-progress completed">

                Bonus Reward Available

            </div>

        </div>

    `;

});


/* ==========================
   LEADERBOARD
========================== */

showLeaderboard.addEventListener("click", () => {

    hideAll();

    leaderboardSection.style.display = "block";

    leaderboardSection.innerHTML = `

        <h2>👑 Eco Champions</h2>

        <br>

        <div class="leaderboard-entry">

            <span class="rank">

                🥇 Rahul

            </span>

            <span>

                950 Points

            </span>

        </div>

        <div class="leaderboard-entry">

            <span class="rank">

                🥈 Priya

            </span>

            <span>

                870 Points

            </span>

        </div>

        <div class="leaderboard-entry">

            <span class="rank">

                🥉 Vikash

            </span>

            <span>

                ${points} Points

            </span>

        </div>

    `;

});


/* ==========================
   HISTORY
========================== */

showHistory.addEventListener("click", () => {

    hideAll();

    historySection.style.display = "block";

    let html = "<h2>📜 Travel History</h2><br>";

    if (history.length === 0) {

        html += "<p>No records available.</p>";
    }

    history.forEach(item => {

        html += `

            <div class="history-item">

                🚗 ${item.mode}

                |

                ${item.distance} KM

                |

                ${item.co2} KG Saved

                |

                ${item.date}

            </div>

        `;
    });

    historySection.innerHTML = html;

});


/* ==========================
   COUPONS
========================== */

showCoupons.addEventListener("click", () => {

    hideAll();

    couponsSection.style.display = "block";

    let html = "<h2>🎁 Reward Coupons</h2><br>";

    const coupons = [

        {
            title: "Amazon ₹100 Voucher",
            points: 300
        },

        {
            title: "Swiggy 20% OFF",
            points: 500
        },

        {
            title: "Zomato ₹200 Cashback",
            points: 700
        }

    ];


    let available = false;


    coupons.forEach(coupon => {

        if (points >= coupon.points) {

            available = true;

            html += `

                <div class="coupon-card">

                    <h3>

                        ${coupon.title}

                    </h3>

                    <div class="coupon-footer">

                        <span class="points-badge">

                            ${coupon.points}
                            Points

                        </span>

                        <button
                            class="redeem-btn">

                            Redeem

                        </button>

                    </div>

                </div>

            `;
        }

    });


    if (!available) {

        html += `

            <div class="no-coupons">

                😔

                <br><br>

                Earn more eco points
                to unlock rewards!

            </div>

        `;
    }

    couponsSection.innerHTML = html;

});