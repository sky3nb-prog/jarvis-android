plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Vector Foto-Swipe: Bilder aufräumen – links wischen = Papierkorb, rechts = behalten.
android {
    namespace = "de.skyler.fotoswipe"
    compileSdk = 35

    defaultConfig {
        applicationId = "de.skyler.fotoswipe"
        minSdk = 30            // Android 11: Papierkorb der Galerie (MediaStore.createTrashRequest)
        targetSdk = 35
        versionCode = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()
        versionName = "1." + (System.getenv("GITHUB_RUN_NUMBER") ?: "0")
    }

    signingConfigs {
        create("jarvis") {
            // fester Schlüssel, damit sich jede neue Version über die alte installieren lässt
            storeFile = file("jarvis.keystore")
            storePassword = "jarvis-app"
            keyAlias = "jarvis"
            keyPassword = "jarvis-app"
        }
    }
    buildTypes {
        getByName("debug") { signingConfig = signingConfigs.getByName("jarvis") }
        getByName("release") {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("jarvis")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    lint {
        checkReleaseBuilds = false
        abortOnError = false
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.activity:activity-ktx:1.9.3")
    implementation("androidx.webkit:webkit:1.12.1")
}
