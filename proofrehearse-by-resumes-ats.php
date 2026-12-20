<?php
/**
 * Plugin Name: ProofRehearse by Resumes ATS
 * Description: Help job seekers turn an example into a concise STAR interview answer. No account, uploads, or tracking.
 * Version: 1.0.0
 * Author: Resumes ATS
 * Author URI: https://resumesats.com/
 * Requires at least: 6.3
 * Requires PHP: 7.4
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: proofrehearse-by-resumes-ats
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function resumes_ats_story_builder_register() {
	wp_register_script( 'resumes-ats-story-builder', plugin_dir_url( __FILE__ ) . 'builder.js', array(), '1.0.0', true );
	wp_register_style( 'resumes-ats-story-builder', plugin_dir_url( __FILE__ ) . 'builder.css', array(), '1.0.0' );
	add_shortcode( 'resumes_ats_interview_story', 'resumes_ats_story_builder_render' );
}
add_action( 'init', 'resumes_ats_story_builder_register' );

function resumes_ats_story_builder_enqueue() {
	$post = get_queried_object();
	if ( is_singular() && $post instanceof WP_Post && has_shortcode( $post->post_content, 'resumes_ats_interview_story' ) ) {
		wp_enqueue_style( 'resumes-ats-story-builder' );
		wp_enqueue_script( 'resumes-ats-story-builder' );
	}
}
add_action( 'wp_enqueue_scripts', 'resumes_ats_story_builder_enqueue' );

function resumes_ats_story_builder_render() {
	wp_enqueue_style( 'resumes-ats-story-builder' );
	wp_enqueue_script( 'resumes-ats-story-builder' );
	ob_start();
	require __DIR__ . '/view.html';
	return ob_get_clean();
}
