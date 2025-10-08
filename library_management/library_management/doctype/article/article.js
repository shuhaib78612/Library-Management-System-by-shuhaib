// Copyright (c) 2025, shuhaib and contributors
// For license information, please see license.txt

frappe.ui.form.on("Article", {
	
    refresh: function(frm) {
 frm.add_custom_button('Create Article Indexing', () => {
 frappe.new_doc('Article Indexing', {
 article: frm.doc.article
 })
 })
 }
});
