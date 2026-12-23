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
        // nur moderne Handys (Galaxy S24+ & Co.) – hält die APK klein (die KI bringt sonst Teile für jeden Prozessor mit)
        ndk { abiFilters += listOf("arm64-v8a") }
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
    // Videoplayer
    implementation("androidx.media3:media3-exoplayer:1.4.1")
    implementation("androidx.media3:media3-ui:1.4.1")
    // KI-Bilderkennung auf dem Handy (ohne Internet)
    implementation("com.google.mlkit:image-labeling:17.0.9")
}
