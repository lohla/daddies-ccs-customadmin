<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */

use Illuminate\Support\Facades\Schema;

class QuasiFaqTable extends \Illuminate\Database\Migrations\Migration
{
    const FAQ_TABLE_NAME = 'quasi-faq';

    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create(self::FAQ_TABLE_NAME, function (\Illuminate\Database\Schema\Blueprint $table) {
            $table->id();
            $table->string('canvas_type', 16)->unique();
            $table->text('content');
            $table->timestamps();
            $table->index('canvas_type');
            $table->index('created_at');
            $table->index('updated_at');
        });

        DB::table(self::FAQ_TABLE_NAME)->insert([
            [
                'canvas_type' => App\Product\CanvasType::SKATEBOARD,
                'content' => <<<HTML
<div class="question">
    <h4>How is a custom board different than a regular skateboard?</h4>
    <p>It’s not. We spent three years developing a board that looks like any high-quality traditional skateboard, rides and wears like a traditional skateboard, costs as much as a traditional skateboard and can ship out quickly so you don’t have to wait for it.</p>
</div>
<div class="question">
    <h4>How long will it take to produce my custom board?</h4>
    <p>We will produce and ship out your custom board in 3-5 business days.</p>
</div>
<div class="question">
    <h4>Will you print any art I submit?</h4>
    <p>We can print almost anything you submit. We can't print any copyrighted material in which you aren't the rights holder. For example, we can't print another company's logo or a Spiderman graphic. By submitting your art for printing, you are acknowledging that you own the material or have express permission to use it. In general, we reserve the right to reject any art at our discretion. You will receive a full refund if you submit art that we can't print.</p>
</div>
<div class="question">
    <h4>For Custom Uploads, what size do the images need to be?</h4>
    <p>Our artboard is 1356 pixels x 4978 pixels, so the ideal image is at least 1600 pixels on the smallest side to ensure a quality result. Smaller images may work just fine as well but we recommend 1600 pixels. If we feel that the image you provide is too small or can’t be reproduced faithfully, we will try to contact you time permitting. We can’t guarantee this though given the volume of custom jobs we are producing. Custom uploaded graphics are subject to our return policy described below.</p>
</div>
<div class="question">
    <h4>How will my graphic be positioned on the board?</h4>
    <p>Your graphic will be positioned approximately where you place it in the art board above. Due to the different board size choices available, there may be slight variations in placement. To the extent you have information in the graphic that you don’t want cut off (e.g. text), don’t place this information at the edges of the board.</p>
</div>
<div class="question">
    <h4>Are Custom boards returnable?</h4>
    <p>Sorry, they aren't. Each board is custom produced so returns aren't allowed. The only exception: if they are damaged upon arrival in which case you must initiate the return within 7 days of receipt. Custom boards that have been used or ridden in any way are not returnable.</p>
</div>
HTML
            ],
            [
                'canvas_type' => App\Product\CanvasType::TOP_GRAPHIC,
                'content' => <<<HTML
<div class="question">
    <h4 class="toggle active">What is a Custom Top Graphic?</h4>
    <div class="panel">
        <p>It's anything you want added to the top of your deck. Check our our Artist Gallery where you'll find works created for CCS by some of the best artists in skateboarding, add custom text with our text tool, or upload your own image.</p>
        <p>The Top Graphic can be gripped with clear grip or left ungripped. We use a commercial grade paper stock and an adhesion process that includes heat and pressure that together create a durable bond with the wood and vivid colors.</p>
        <p>The art is applied to the middle of the deck. The maximum image size is 6.5" wide x 8.0" tall.</p>
        <div class="panel-images">
            <img src="https://customs.ccs.com/images/quasi-faq/all-decks.jpg" alt="" />
            <img src="https://customs.ccs.com/images/quasi-faq/gripping.jpg" alt="" />
        </div>
    </div>
</div>
<div class="question">
    <h4 class="toggle">How is Grip Tape Applied?</h4>
    <div class="panel">
        <p>We will apply clear grip tape over your top graphic or send you a piece of clear grip tape to apply yourself.</p>
        <p>When you are on the <span style="text-decoration: underline;"><strong>regular</strong></span> skateboard deck or complete skateboard product page for the board you want, you'll be able to select whatever grip tape you want. Then just choose if you want us to apply the grip or not.</p>
        <p>If you select "Apply" we will apply the Clear Grip Tape over the Top Graphic and then apply whatever other grip you've selected over the rest of your deck. We'll also send you the unused portion of the regular grip you select in case you want it down the road.</p>
        <p>If you select "Do Not Apply" we will send you a full sheet of whatever grip you select plus a strip of clear grip to cover your Top Graphic.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">How is the Graphic applied and what type of printing material do you use?</h4>
    <div class="panel">
        <p>We use a special process, combining heat and pressure, to create a tight bond with the wood deck that looks natural and polished. We have also sourced commercial grade paper stock only available to commercial buyers that is durable and promotes color richness.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Will you cut out my graphic?</h4>
    <div class="panel">
        <p>It depends. We print on a sheet of white 6.5" x 8.0" commercial grade paper stock. If your graphic has clearly defined borders, we will cut the sheet to eliminate the unused portion of the paper graphic (see "Crying Skull" as an example below). However, if there are no defined borders, we won't cut the sheet (see "Headache" below). Lastly, if your image has borders that are are a part of the image, we will leave those borders in and keep some "bleed" around the edges (like a picture frame). How we cut the image is in our discretion but we'll contact you if we think it's a close call.</p>
        <div class="panel-images">
            <img src="https://customs.ccs.com/images/quasi-faq/skull-graphic.jpg" alt="" />
            <img src="https://customs.ccs.com/images/quasi-faq/headache.jpg" alt="" />
        </div>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Can you print a white image?</h4>
    <div class="panel">
        <p>Usually. If white is a part of an image that has other colors, we can certainly print it. But if you just want to print white text, we can't currently do that because we print on white paper. We may change that up in the future and offer up different color backgrounds.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Will you print any art I submit?</h4>
    <div class="panel">
        <p>We can print almost anything you submit. We can't print any copyrighted material in which you aren't the rights holder. For example, we can't print another company's logo or a Spiderman graphic. By submitting your art for printing, you are acknowledging that you own the material or have express permission to use it. In general, we reserve the right to reject any art at our discretion. Our full terms and conditions can be found <a href="/pages/terms-and-conditions" target="_blank">here.</a></p>
        <p>You will receive a full refund if you submit art that we can't print.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">How long will it take to get my deck?</h4>
    <div class="panel">
        <p>Our goal is to ship out decks with Top Graphics within one business day. However, due to the custom nature of our work, decks with Top Graphics can take up to three business days to produce and ship out of our warehouse.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Are decks with Top Graphics returnable?</h4>
    <div class="panel">
        <p>Sorry, they aren't. Each Top Graphic is custom produced so returns aren't allowed. The only exception: if they are damaged upon arrival in which case you must initiate the return within 7 days of receipt.</p>
    </div>
</div>
HTML
            ],
            [
                'canvas_type' => App\Product\CanvasType::T_SHIRT,
                'content' => <<<HTML
<div class="question">
    <h4>How long will it take to produce my order?</h4>
    <p>Each order is custom produced so please assume it will take 3-5 business days to ship out your order. This is in addition to transit time.</p>
</div>
<div class="question">
    <h4>Can I return my order?</h4>
    <p>Sorry, you can’t. Because these goods are custom produced, we don’t allow returns unless orders arrived damaged or materially different than what was ordered, in which case you must initiate the return within 7 days of receipt.</p>
</div>
HTML
            ],
            [
                'canvas_type' => App\Product\CanvasType::GRIPTAPE,
                'content' => <<<HTML
<div class="question">
    <h4 class="toggle active">What kind of grip tape are you using?</h4>
    <div class="panel">
        <p>Jessup.</p>
        <div class="panel-images">
            <img src="https://customs.ccs.com/images/quasi-faq/custom-grip-1.jpg" alt="" />
            <img src="https://customs.ccs.com/images/quasi-faq/custom-grip-2.jpg" alt="" />
        </div>
    </div>
</div>
<div class="question">
    <h4 class="toggle">How long will it take to produce and ship out my custom grip tape?</h4>
    <div class="panel">
        <p>We will produce and ship out your Custom griptape in 2-3 business days.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Will you print any art I submit?</h4>
    <div class="panel">
        <p>Almost anything. We can't print any copyrighted material you don’t own or have the right to use. For example, we can't print another company's logo or a Spiderman graphic. By submitting your art for printing, you are acknowledging that you own the material or have express permission from a right’s holder to use it. We also won’t print anything we consider offensive. In general, we reserve the right to reject any art at our discretion.</p>
        <p>You will receive a full refund if you submit an image that we can't print.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">What size should my uploaded image be?</h4>
    <div class="panel">
        <p>Images are ideally 2250x750 to ensure the highest quality result. Smaller images can work just great but 2250x750 ensures a terrific result. If we feel that the image you’ve provided is too small or can’t be reproduced faithfully, we will try to contact, you time permitting. We can’t guarantee this though given the volume of custom jobs we are producing. Custom uploaded graphics are subject to our return policy described below.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Is custom grip returnable?</h4>
    <div class="panel">
        <p>Sorry, no. Each piece of grip is custom produced so returns aren't allowed. The only exception: grip that arrives damaged upon arrival; in this case you must initiate the return within 7 days of receipt and send us a picture of the grip to customercare@ccs.com. Grip that has been used in any way is not returnable.</p>
    </div>
</div>
HTML
            ],
            [
                'canvas_type' => App\Product\CanvasType::PANTS,
                'content' => <<<HTML
<div class="question">
    <h4 class="toggle active">How does CCS do this?</h4>
    <div class="panel">
        <p>Each and every cuff print is truly a custom job. Our Print Specialists in Portland, Oregon prep all garments and graphics by hand and then we use the latest in direct-to-garment printing technology to produce exceptional prints.</p>
        <div class="panel-images">
            <iframe src="https://www.youtube.com/embed/erOmudaSWfU?rel=0" width="471" height="226" frameborder="0" allowfullscreen></iframe>
            <img src="https://customs.ccs.com/images/quasi-faq/what-cuffs-are2.jpg" alt="" />
            <img src="https://customs.ccs.com/images/quasi-faq/what-cuffs-are1.jpg" alt="" />
            <img src="https://customs.ccs.com/images/quasi-faq/what-cuffs-are4.jpg" alt="" />
        </div>
    </div>
</div>
<div class="question">
    <h4 class="toggle">How much do Cuff Prints cost?</h4>
    <div class="panel">
        <p>We charge by the number of Positions you elect to print. You can print in up to four Positions: (i) the Front of your Left Leg cuff, (ii) the Back of your Left Leg cuff, (iii) the Front of your Right Leg cuff, and (iv) the Back of your Right Leg Cuff.
        <p>It costs $8 to print one Position, and $4 for each additional Position. For example, it costs $20 to print in all four possible Positions.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Can you print on any color jean or chino?</h4>
    <div class="panel">
        <p>Currently, we'll print on everything except black jeans. The print on black jeans looks fantastic but we're not yet satisfied with its durability. Once we complete some more testing, we hope to be able to offer Cuff Prints on black jeans. Until then, you can print on everything else!</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Will you print any art I submit?</h4>
    <div class="panel">
        <p>We can print almost anything you submit. We can’t print any copyrighted material in which you aren’t the rights holder. For example, we can’t print another company’s logo or a Spiderman graphic. In general, we reserve the right to reject any art at our discretion. Our full terms and conditions can be found <a href="/pages/terms-and-conditions" target="_blank">here.</a>
        <p>You will receive a full refund if you submit art that we can’t print.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Are you printing on the inside or outside of the pant?</h4>
    <div class="panel">
        <p>We are only printing on the inside of the pant so you’ll only be able to see the graphic when you cuff it.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">How will fabric types and colors affect the print?</h4>
    <div class="panel">
        <p>Our focus is on getting you a beautiful result. Because we are working with different fabrics (denim and chinos) and loads of different colors, individual graphics won’t necessarily appear the same on different fabric & color combinations.</p>
        <p>The biggest factor that determines how the graphic looks and feels is if we lay down a white ink base layer and then print your graphic on top of it. To use white or to not use white? That is the question. The results are awesome either way – but they produce a different outcome. When we print on lighter-colored fabrics, we try to avoid using white. Even if the graphic has some white in it, we won’t necessarily use white ink, preferring to have the fabric color itself stand in for the white. Without white ink, you can see the gentle outlines of the fabric even with the graphic on top of it. It looks amazing. The color may end up being a bit more muted than in the graphic file itself but we think the trade-off is worth it because it looks So. Damn. Good.</p>
        <p>When we do use white ink? When brightness, in our judgment, really matters. We lay down a white base layer if the fabric is darker, the white is an essential part of the graphic, or if we really think it’s important for the colors to pop.</p>
        <p>Our Print Specialists are trained to make a solid judgment call as to when to use white ink or not. Sometimes, it’s a no brainer, like if we’re printing on a black chino. Other times it’s more art than science and we just focus on whatever we think will look the best.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">What portion of the pant leg is the “Art Board” displaying?</h4>
    <div class="panel">
        <p>You'll see an "Art Board" if you are using the Scribble or Custom Upload features. The Art Board is displaying the inside pant leg at the bottom. It’s the area a person would see if they are looking at you while you are wearing the pants.</p>
        <div class="panel-images">
            <img src="https://customs.ccs.com/images/quasi-faq/cuff-custom-artboard-1.jpg" alt="" />
            <img src="https://customs.ccs.com/images/quasi-faq/cuff-custom-artboard-2.jpg" alt="" />
        </div>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Where exactly will my graphic or Scribble be placed on the cuff and how big will it be?</h4>
    <div class="panel">
        <p>For Custom Uploads and Scribbles: Place your custom graphic or Scribble inside the dotted lines above and we will print it in approximately the same spot you request it. We say “approximately” because the width of the pant leg changes based on the fit of the pant (e.g., relaxed fit pants have wider legs than skinny fit pants).</p>
        <p>Your custom graphic or Scribble can be up to 2.5 inches high. When selecting your image height and placement, give consideration to how you like cuffing your pants. For example, if you prefer a 1.25” single cuff, you may want a graphic approximately 1” tall and to place it in the top portion of the Art Board (the area you Scribble or Custom Upload a graphic). If you plan to double cuff your pants, place your graphic in the lower section. And if you're not sure, go ahead and center your graphic in the middle of the Art Board. This will give you the most flexibility. See placement and sizing examples below.</p>
        <p>For Artist Series prints: We select the placement and size of the art. The images of the Artist Series that are provided indicate the placement and the size. It is up to you though to determine which Positions you want the art (Left Leg / Front; Left Leg, Back; Right Leg / Front; Right Leg / Back).</p>
        <div class="panel-images">
            <img src="https://customs.ccs.com/images/quasi-faq/cuff-custom-single-cuff-1-updated.jpg" alt="" />
            <img src="https://customs.ccs.com/images/quasi-faq/cuff-custom-single-cuff-2-updated.jpg" alt="" />
            <img src="https://customs.ccs.com/images/quasi-faq/cuff-custom-double-cuff-1-updated.jpg" alt="" />
            <img src="https://customs.ccs.com/images/quasi-faq/cuff-custom-double-cuff-2-updated.jpg" alt="" />
        </div>
    </div>
</div>
<div class="question">
    <h4 class="toggle">Are the pants returnable?</h4>
    <div class="panel">
        <p>Because pants with prints are custom made, they are not returnable. If, however, the pants are damaged upon receipt, they can be sent back within 7 days of receipt for a refund. Pants without Cuff Prints are returnable, subject to our normal return policies.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">What are the care instructions?</h4>
    <div class="panel">
        <p>We recommend machine washing in cold water and machine drying on tumble dry low. If your pants have white ink, you will follow different instructions for your first wash. These instructions will come with your order.</p>
        <p>Note that your pants may feel a bit snug after washing and drying. That's because of the elastic that gives your pants its stretch. As with other brands of pants that have elastic, your pants will return to their normal, comfy shape a few minutes after you start wearing them.</p>
    </div>
</div>
<div class="question">
    <h4 class="toggle">When will my pants ship out to me?</h4>
    <div class="panel">
        <p>Because of the custom nature of the work, it currently takes approximately three business days to produce and ship out custom pants from our facility.</p>
    </div>
</div>
HTML
            ]
        ]);
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table(self::FAQ_TABLE_NAME, function (Blueprint $table) {
            $table->drop();
        });
    }
}
