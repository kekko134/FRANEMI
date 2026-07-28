from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/story")
def story():
    return render_template("story.html")


@app.route("/memories")
def memories():
    return render_template("memories.html")


@app.route("/universe")
def universe():
    return render_template("universe.html")


@app.route("/game")
def game():
    return render_template("game.html")


@app.route("/secret")
def secret():
    return render_template("secret.html")


if __name__ == "__main__":
    app.run(debug=True)
